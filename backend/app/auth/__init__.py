"""Authentication module for Supabase JWT verification and user context."""

__all__ = ["CurrentUser", "get_current_user"]

from .dependencies import CurrentUser, get_current_user
