CREATE TYPE item_status AS ENUM ('available', 'held', 'sold');

CREATE TABLE items (
  id                  BIGSERIAL PRIMARY KEY,
  drop_id             TEXT        NOT NULL,
  square_variation_id TEXT        NOT NULL UNIQUE,
  status              item_status NOT NULL DEFAULT 'available',
  held_by             TEXT,                -- cart/session ID
  held_until          TIMESTAMPTZ,
  sold_at             TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- A held item must say who holds it and until when
  CONSTRAINT held_fields_consistent CHECK (
    (status = 'held' AND held_by IS NOT NULL AND held_until IS NOT NULL)
    OR (status <> 'held')
  )
);

CREATE INDEX items_drop_status_idx ON items (drop_id, status);
CREATE INDEX items_held_by_idx ON items (held_by) WHERE held_by IS NOT NULL;

CREATE TABLE drops (
  id BIGSERIAL PRIMARY KEY,
  is_available BOOLEAN NOT NULL DEFAULT FALSE
);

INSERT INTO drops (id, is_available) VALUES (1, false);
