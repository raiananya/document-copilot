"""Supabase client initialization and management for user-scoped and admin operations."""

from __future__ import annotations

from supabase import Client, create_client

from app.config import settings


def get_service_role_client() -> Client:
    """
    Create a Supabase client with service-role credentials.

    Used for privileged backend operations that must bypass RLS policies
    (e.g., creating records on behalf of users, running background jobs).

    Returns:
        Supabase client with service-role key.
    """
    return create_client(settings.supabase_url, settings.supabase_service_role_key)


def get_user_scoped_client(user_jwt_token: str) -> Client:
    """
    Create a Supabase client scoped to a specific authenticated user.

    The client enforces RLS policies using the provided JWT token,
    so the user can only access their own records.

    Args:
        user_jwt_token: Supabase JWT access token from the authenticated user.

    Returns:
        Supabase client with user's JWT token for RLS-scoped operations.
    """
    client = create_client(settings.supabase_url, settings.supabase_anon_key)
    client.auth.set_session(user_jwt_token, user_jwt_token)
    return client
