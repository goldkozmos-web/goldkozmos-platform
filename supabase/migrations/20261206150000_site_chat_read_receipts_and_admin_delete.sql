begin;

alter table public.chat_messages
  add column if not exists read_at timestamptz;

create index if not exists chat_messages_unread_by_sender
  on public.chat_messages (thread_id, sender, read_at)
  where read_at is null;

create or replace function public.chat_visit(
  p_token text,
  p_body text default null,
  p_name text default null,
  p_request uuid default null
)
returns jsonb language plpgsql security definer set search_path=public as $$
declare t public.chat_threads; m public.chat_messages; h text;
begin
 if p_token !~ '^[a-f0-9]{64}$' or p_token is null then raise exception 'Geçersiz sohbet.'; end if;
 h:=encode(sha256(convert_to(p_token,'UTF8')),'hex');
 perform pg_advisory_xact_lock(hashtextextended(h,0));
 select * into t from public.chat_threads where token_hash=h;
 if p_body is not null then
  if length(trim(p_body)) not between 1 and 2000 or p_request is null then raise exception 'Mesaj 1–2000 karakter olmalı.'; end if;
  if t.id is null then
   if (select count(*) from public.chat_threads where created_at>now()-interval '1 day')>=500 then raise exception 'Şu an yoğunluk var. Biraz sonra tekrar dene.'; end if;
   insert into public.chat_threads(token_hash,name) values(h,left(coalesce(nullif(trim(p_name),''),'Ziyaretçi'),60)) returning * into t;
  end if;
  select * into m from public.chat_messages where thread_id=t.id and request_id=p_request;
  if m.id is null then
   if (select count(*) from public.chat_messages where thread_id=t.id and sender='visitor' and created_at>now()-interval '1 minute')>=5
    or (select count(*) from public.chat_messages where thread_id=t.id and sender='visitor' and created_at>now()-interval '1 day')>=100 then raise exception 'Çok hızlı yazıyorsun. Biraz bekleyip tekrar dene.'; end if;
   insert into public.chat_messages(thread_id,sender,body,request_id) values(t.id,'visitor',trim(p_body),p_request) returning * into m;
   update public.chat_threads set updated_at=now(),unread=unread+1 where id=t.id;
  else
   update public.chat_messages set read_at=coalesce(read_at,now()) where thread_id=t.id and sender='admin' and read_at is null;
   return jsonb_build_object('messages',(select coalesce(jsonb_agg(x order by x.created_at,x.id),'[]'::jsonb) from (select id,sender,body,created_at,read_at from public.chat_messages where thread_id=t.id order by created_at desc,id desc limit 200) x),'new',false);
  end if;
 end if;
 if t.id is not null then
  update public.chat_messages set read_at=coalesce(read_at,now()) where thread_id=t.id and sender='admin' and read_at is null;
 end if;
 return jsonb_build_object('messages',(select coalesce(jsonb_agg(x order by x.created_at,x.id),'[]'::jsonb) from (select id,sender,body,created_at,read_at from public.chat_messages where thread_id=t.id order by created_at desc,id desc limit 200) x),'new',m.id is not null);
end $$;
revoke all on function public.chat_visit(text,text,text,uuid) from public;
grant execute on function public.chat_visit(text,text,text,uuid) to anon,authenticated;

create or replace function public.chat_admin_mark_read(p_thread uuid)
returns void language plpgsql security definer set search_path=public as $$
begin
 if coalesce(lower(auth.jwt()->>'email'),'')<>'goldkozmos@gmail.com' then raise exception 'Yönetici girişi gerekli.'; end if;
 update public.chat_messages set read_at=coalesce(read_at,now()) where thread_id=p_thread and sender='visitor' and read_at is null;
 update public.chat_threads set unread=0 where id=p_thread;
end $$;
revoke all on function public.chat_admin_mark_read(uuid) from public,anon;
grant execute on function public.chat_admin_mark_read(uuid) to authenticated;

create or replace function public.chat_admin_delete_message(p_thread uuid,p_message uuid)
returns void language plpgsql security definer set search_path=public as $$
declare m public.chat_messages;
begin
 if coalesce(lower(auth.jwt()->>'email'),'')<>'goldkozmos@gmail.com' then raise exception 'Yönetici girişi gerekli.'; end if;
 select * into m from public.chat_messages where id=p_message and thread_id=p_thread for update;
 if not found then raise exception 'Mesaj bulunamadı.'; end if;
 delete from public.chat_messages where id=m.id;
 if m.sender='visitor' and m.read_at is null then
  update public.chat_threads set unread=greatest(0,unread-1) where id=p_thread;
 end if;
 update public.chat_threads set updated_at=coalesce((select max(created_at) from public.chat_messages where thread_id=p_thread),created_at) where id=p_thread;
end $$;
revoke all on function public.chat_admin_delete_message(uuid,uuid) from public,anon;
grant execute on function public.chat_admin_delete_message(uuid,uuid) to authenticated;

commit;
