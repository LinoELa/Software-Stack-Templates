package com.awasamemo.signaldeck.ui

import android.content.res.ColorStateList
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.awasamemo.signaldeck.R
import com.awasamemo.signaldeck.databinding.ItemMemoBinding
import com.awasamemo.signaldeck.model.Memo
import com.awasamemo.signaldeck.model.MemoStatus

class MemoAdapter(
    private val onCycleClick: (Memo) -> Unit,
    private val onRemoveClick: (Memo) -> Unit,
) : ListAdapter<Memo, MemoAdapter.MemoViewHolder>(MemoDiffCallback()) {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): MemoViewHolder {
        val binding = ItemMemoBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return MemoViewHolder(binding)
    }

    override fun onBindViewHolder(holder: MemoViewHolder, position: Int) {
        holder.bind(getItem(position))
    }

    inner class MemoViewHolder(
        private val binding: ItemMemoBinding,
    ) : RecyclerView.ViewHolder(binding.root) {
        fun bind(memo: Memo) {
            binding.titleText.text = memo.title
            binding.summaryText.text = memo.summary
            binding.metaText.text =
                itemView.context.getString(R.string.memo_meta, memo.owner, memo.lane)
            binding.updatedAtText.text = memo.updatedAt
            binding.statusChip.text = memo.status.label
            binding.statusChip.chipBackgroundColor =
                ColorStateList.valueOf(
                    ContextCompat.getColor(itemView.context, backgroundColorFor(memo.status)),
                )
            binding.statusChip.setTextColor(
                ContextCompat.getColor(itemView.context, textColorFor(memo.status)),
            )

            binding.cycleButton.setOnClickListener { onCycleClick(memo) }
            binding.removeButton.setOnClickListener { onRemoveClick(memo) }
        }
    }

    private fun backgroundColorFor(status: MemoStatus): Int =
        when (status) {
            MemoStatus.DRAFT -> R.color.statusDraftBackground
            MemoStatus.WORKING -> R.color.statusWorkingBackground
            MemoStatus.READY -> R.color.statusReadyBackground
            MemoStatus.ARCHIVED -> R.color.statusArchivedBackground
        }

    private fun textColorFor(status: MemoStatus): Int =
        when (status) {
            MemoStatus.DRAFT -> R.color.statusDraftText
            MemoStatus.WORKING -> R.color.statusWorkingText
            MemoStatus.READY -> R.color.statusReadyText
            MemoStatus.ARCHIVED -> R.color.statusArchivedText
        }
}

private class MemoDiffCallback : DiffUtil.ItemCallback<Memo>() {
    override fun areItemsTheSame(oldItem: Memo, newItem: Memo): Boolean = oldItem.id == newItem.id

    override fun areContentsTheSame(oldItem: Memo, newItem: Memo): Boolean = oldItem == newItem
}
