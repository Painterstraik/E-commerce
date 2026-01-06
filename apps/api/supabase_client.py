import os
from supabase import create_client, Client


def get_service_client() -> Client:
    url = os.getenv("SUPABASE_URL", "")
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
    if not url or not key:
        raise RuntimeError("SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing")
    return create_client(url, key)


def get_user_client(access_token: str) -> Client:
    url = os.getenv("SUPABASE_URL", "")
    if not url or not access_token:
        raise RuntimeError("SUPABASE_URL or access token missing")
    return create_client(url, access_token)
