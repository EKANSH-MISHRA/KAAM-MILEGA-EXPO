-- Enable UUID extension for generating unique IDs
create extension if not exists "uuid-ossp";

-- Enable Full Text Search if needed later
create extension if not exists "pg_trgm";
