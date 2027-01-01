-- Supporting indexes for community foreign keys and moderation lookups.
create index if not exists community_comments_parent_idx on public.community_comments(parent_id);
create index if not exists community_comments_reply_to_idx on public.community_comments(reply_to);
create index if not exists community_comments_user_idx on public.community_comments(user_id);
create index if not exists community_posts_user_idx on public.community_posts(user_id);
create index if not exists community_reactions_comment_idx on public.community_reactions(comment_id) where comment_id is not null;
create index if not exists community_reactions_post_idx on public.community_reactions(post_id) where post_id is not null;
create index if not exists community_reports_comment_idx on public.community_reports(comment_id) where comment_id is not null;
create index if not exists community_reports_post_idx on public.community_reports(post_id);
create index if not exists community_saves_post_idx on public.community_saves(post_id);
