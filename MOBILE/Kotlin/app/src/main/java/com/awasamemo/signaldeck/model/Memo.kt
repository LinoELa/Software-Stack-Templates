package com.awasamemo.signaldeck.model

data class Memo(
    val id: String,
    val title: String,
    val owner: String,
    val lane: String,
    val summary: String,
    val status: MemoStatus,
    val updatedAt: String,
)

enum class MemoStatus(val label: String) {
    DRAFT("Draft"),
    WORKING("Working"),
    READY("Ready"),
    ARCHIVED("Archived"),
    ;

    fun next(): MemoStatus =
        when (this) {
            DRAFT -> WORKING
            WORKING -> READY
            READY -> ARCHIVED
            ARCHIVED -> DRAFT
        }

    companion object {
        fun fromLabel(label: String): MemoStatus =
            entries.firstOrNull { it.label.equals(label, ignoreCase = true) } ?: DRAFT
    }
}

enum class MemoStatusFilter(val label: String) {
    ALL("All"),
    DRAFT("Draft"),
    WORKING("Working"),
    READY("Ready"),
    ARCHIVED("Archived"),
    ;

    fun matches(status: MemoStatus): Boolean = this == ALL || name == status.name
}

object MemoFixtures {
    fun demoMemos(): List<Memo> =
        listOf(
            Memo(
                id = "memo-1",
                title = "Tighten the onboarding copy",
                owner = "Lina",
                lane = "Experience",
                summary = "Keep the hero focused on the first successful action instead of the full roadmap.",
                status = MemoStatus.READY,
                updatedAt = "Updated today at 08:30",
            ),
            Memo(
                id = "memo-2",
                title = "Clarify the health response",
                owner = "Jon",
                lane = "Platform",
                summary = "Make the baseline API starter return a predictable status shape for docs and tests.",
                status = MemoStatus.WORKING,
                updatedAt = "Updated today at 10:00",
            ),
            Memo(
                id = "memo-3",
                title = "Archive January prototype",
                owner = "Marta",
                lane = "Research",
                summary = "Preserve the learnings, but move the experiment out of the active backlog.",
                status = MemoStatus.ARCHIVED,
                updatedAt = "Updated yesterday at 17:40",
            ),
        )
}
