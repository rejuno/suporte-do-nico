-- Uma agência cuida dos sites dos clientes. Todo dado do sistema pertence a uma.
CREATE TABLE agencies (
    id         uuid PRIMARY KEY,
    name       varchar(80) NOT NULL,
    created_at timestamptz NOT NULL,
    CONSTRAINT agencies_name_not_blank CHECK (btrim(name) <> '')
);
