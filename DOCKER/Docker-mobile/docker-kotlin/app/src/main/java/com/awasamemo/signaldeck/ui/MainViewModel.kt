package com.awasamemo.signaldeck.ui

import androidx.lifecycle.LiveData
import androidx.lifecycle.MediatorLiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import com.awasamemo.signaldeck.model.Memo
import com.awasamemo.signaldeck.model.MemoFixtures
import com.awasamemo.signaldeck.model.MemoStatus
import com.awasamemo.signaldeck.model.MemoStatusFilter

class MainViewModel : ViewModel() {
    private val memos = MutableLiveData(MemoFixtures.demoMemos())
    private val query = MutableLiveData("")
    private val statusFilter = MutableLiveData(MemoStatusFilter.ALL)

    private val _visibleMemos =
        MediatorLiveData<List<Memo>>().apply {
            addSource(memos) { recalculate() }
            addSource(query) { recalculate() }
            addSource(statusFilter) { recalculate() }
            value = MemoFixtures.demoMemos()
        }

    val visibleMemos: LiveData<List<Memo>> = _visibleMemos

    fun updateQuery(value: String) {
        query.value = value
    }

    fun updateStatusFilter(value: MemoStatusFilter) {
        statusFilter.value = value
    }

    fun addMemo(
        title: String,
        owner: String,
        lane: String,
        summary: String,
        status: MemoStatus,
    ) {
        val safeTitle = title.lowercase().replace(" ", "-")
        val newMemo =
            Memo(
                id = "$safeTitle-${System.currentTimeMillis()}",
                title = title,
                owner = owner,
                lane = lane,
                summary = summary,
                status = status,
                updatedAt = "Updated just now",
            )

        val current = memos.value.orEmpty()
        memos.value = listOf(newMemo) + current
    }

    fun cycleStatus(memo: Memo) {
        val current = memos.value.orEmpty()
        memos.value =
            current.map { currentMemo ->
                if (currentMemo.id != memo.id) {
                    currentMemo
                } else {
                    currentMemo.copy(
                        status = currentMemo.status.next(),
                        updatedAt = "Updated just now",
                    )
                }
            }
    }

    fun removeMemo(memo: Memo) {
        memos.value = memos.value.orEmpty().filterNot { currentMemo -> currentMemo.id == memo.id }
    }

    private fun recalculate() {
        val activeQuery = query.value.orEmpty().trim().lowercase()
        val activeFilter = statusFilter.value ?: MemoStatusFilter.ALL

        _visibleMemos.value =
            memos.value.orEmpty().filter { memo ->
                val matchesQuery =
                    activeQuery.isBlank() ||
                        listOf(memo.title, memo.owner, memo.lane, memo.summary)
                            .joinToString(" ")
                            .lowercase()
                            .contains(activeQuery)
                val matchesStatus = activeFilter.matches(memo.status)
                matchesQuery && matchesStatus
            }
    }
}
