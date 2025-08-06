"""add usage_logs table

Revision ID: 2bab5f7288bc
Revises: 1ed7ff4e51c5
Create Date: 2025-08-05 14:43:40.568544

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '2bab5f7288bc'
down_revision: Union[str, None] = '1ed7ff4e51c5'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
