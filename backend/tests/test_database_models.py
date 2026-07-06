from app.database import Base
from app.database.models import (
    ChatMessage,
    ChatThread,
    DocumentChunk,
    MessageCitation,
    SourceDocument,
    User,
)


def test_model_metadata_contains_expected_tables() -> None:
    table_names = set(Base.metadata.tables)
    expected_tables = {
        "users",
        "source_documents",
        "document_chunks",
        "chat_threads",
        "chat_messages",
        "message_citations",
    }

    assert expected_tables <= table_names
