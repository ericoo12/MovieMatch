-- Land: vilket lands streamingutbud rummet (och Solo Swipe) använder.

alter table rooms add constraint rooms_region_format check (region ~ '^[A-Z]{2}$');
alter table profiles add column region text check (region ~ '^[A-Z]{2}$');

-- Rumsledaren väljer land i lobbyn innan start.
create function set_region(p_room uuid, p_region text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_region is null or p_region !~ '^[A-Z]{2}$' then
    raise exception 'Ogiltigt land';
  end if;
  update rooms set region = p_region
    where id = p_room and host_id = auth.uid() and status = 'lobby';
  if not found then
    raise exception 'Bara rumsledaren kan välja land innan start';
  end if;
end;
$$;

-- Ditt land sparas på profilen och används för nya rum och Solo Swipe.
create function save_my_region(p_region text) returns profiles
language plpgsql security definer set search_path = public as $$
declare
  v profiles;
begin
  if p_region is null or p_region !~ '^[A-Z]{2}$' then
    raise exception 'Ogiltigt land';
  end if;
  perform my_profile();
  update profiles set region = p_region where user_id = auth.uid() returning * into v;
  return v;
end;
$$;

-- Nya rum får rumsledarens land.
create or replace function create_room(p_group uuid default null) returns text
language plpgsql security definer set search_path = public as $$
declare
  v_room rooms;
begin
  if auth.uid() is null then
    raise exception 'Inte inloggad';
  end if;
  if p_group is not null and not is_group_member(p_group) then
    raise exception 'Du är inte med i gruppen';
  end if;
  insert into rooms (code, host_id, is_premium, group_id, region)
    values (
      new_room_code(), auth.uid(), is_premium(), p_group,
      coalesce((select region from profiles where user_id = auth.uid()), 'SE')
    )
    returning * into v_room;
  insert into participants (room_id, user_id, is_host) values (v_room.id, auth.uid(), true);
  return v_room.code;
end;
$$;
