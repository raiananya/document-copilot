"""FastAPI dependencies for Supabase JWT authentication and authorization."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.database.supabase import get_service_role_client

security = HTTPBearer()


@dataclass
class CurrentUser:
    """Authenticated user extracted from Supabase JWT token."""

    user_id: str
    email: str
    supabase_id: str


async def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials, Depends(security)],
) -> CurrentUser:
    """
    Verify the Supabase JWT token and return the authenticated user.

    Raises HTTPException with 401 if the token is missing, invalid, or expired.

    Args:
        credentials: HTTP Bearer token from the Authorization header.

    Returns:
        CurrentUser with verified user_id, email, and supabase_id.

    Raises:
        HTTPException: 401 if token is invalid or expired.
    """
    token = credentials.credentials

    try:
        # Use service-role client to verify the token via Supabase Auth
        client = get_service_role_client()
        user = client.auth.get_user(token)

        if not user or not user.user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired token",
            )

        return CurrentUser(
            user_id=user.user.id,
            email=user.user.email or "",
            supabase_id=user.user.id,
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        ) from e
