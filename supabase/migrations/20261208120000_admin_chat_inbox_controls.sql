begin;

alter table public.chat_threads
  add column if not exists is_important boolean not null default false;

create or replace function public.chat_admin_mark_unread(p_thread uuid)
returns void language plpgsql security definer set search_path=public as $$
begin
 if coalesce(lower(auth.jwt()->>'email'),'')<>'goldkozmos@gmail.com' then raise exception 'Yönetici girişi gerekli.'; end if;
 update public.chat_messages set read_at=null
  where id=(select id from public.chat_messages where thread_id=p_thread and sender='visitor' order by created_at desc,id desc limit 1);
 update public.chat_threads
  set unread=greatest(1,(select count(*)::integer from public.chat_messages where thread_id=p_thread and sender='visitor' and read_at is null))
  where id=p_thread;
 if not found then raise exception 'Sohbet bulunamadı.'; end if;
end $$;
revoke all on function public.chat_admin_mark_unread(uuid) from public,anon;
grant execute on function public.chat_admin_mark_unread(uuid) to authenticated;

create or replace function public.chat_admin_set_important(p_thread uuid,p_important boolean)
returns void language plpgsql security definer set search_path=public as $$
begin
 if coalesce(lower(auth.jwt()->>'email'),'')<>'goldkozmos@gmail.com' then raise exception 'Yönetici girişi gerekli.'; end if;
 update public.chat_threads set is_important=p_important where id=p_thread;
 if not found then raise exception 'Sohbet bulunamadı.'; end if;
end $$;
revoke all on function public.chat_admin_set_important(uuid,boolean) from public,anon;
grant execute on function public.chat_admin_set_important(uuid,boolean) to authenticated;

create or replace function public.chat_admin_delete_thread(p_thread uuid)
returns void language plpgsql security definer set search_path=public as $$
begin
 if coalesce(lower(auth.jwt()->>'email'),'')<>'goldkozmos@gmail.com' then raise exception 'Yönetici girişi gerekli.'; end if;
 delete from public.chat_threads where id=p_thread;
 if not found then raise exception 'Sohbet bulunamadı.'; end if;
end $$;
revoke all on function public.chat_admin_delete_thread(uuid) from public,anon;
grant execute on function public.chat_admin_delete_thread(uuid) to authenticated;

commit;

