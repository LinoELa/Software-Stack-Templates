package com.awasamemo.signaldeck

import android.os.Bundle
import android.widget.ArrayAdapter
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.isVisible
import androidx.core.widget.doOnTextChanged
import androidx.recyclerview.widget.LinearLayoutManager
import com.awasamemo.signaldeck.databinding.ActivityMainBinding
import com.awasamemo.signaldeck.model.MemoStatus
import com.awasamemo.signaldeck.model.MemoStatusFilter
import com.awasamemo.signaldeck.ui.MainViewModel
import com.awasamemo.signaldeck.ui.MemoAdapter

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding
    private val viewModel: MainViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupFilters()
        setupComposer()
        setupList()
        observeState()
    }

    private fun setupFilters() {
        val filterOptions = MemoStatusFilter.entries.map { it.label }
        binding.filterInput.setAdapter(
            ArrayAdapter(this, android.R.layout.simple_list_item_1, filterOptions),
        )
        binding.filterInput.setText(MemoStatusFilter.ALL.label, false)
        binding.filterInput.setOnItemClickListener { _, _, position, _ ->
            viewModel.updateStatusFilter(MemoStatusFilter.entries[position])
        }

        binding.searchInput.doOnTextChanged { text, _, _, _ ->
            viewModel.updateQuery(text?.toString().orEmpty())
        }
    }

    private fun setupComposer() {
        val statusOptions = MemoStatus.entries.map { it.label }
        binding.statusInput.setAdapter(
            ArrayAdapter(this, android.R.layout.simple_list_item_1, statusOptions),
        )
        binding.statusInput.setText(MemoStatus.DRAFT.label, false)

        binding.addButton.setOnClickListener {
            if (!validateComposer()) {
                return@setOnClickListener
            }

            viewModel.addMemo(
                title = binding.titleInput.text.toString().trim(),
                owner = binding.ownerInput.text.toString().trim(),
                lane = binding.laneInput.text.toString().trim(),
                summary = binding.summaryInput.text.toString().trim(),
                status = MemoStatus.fromLabel(binding.statusInput.text.toString().trim()),
            )
            clearComposer()
        }

        binding.clearButton.setOnClickListener {
            clearComposer()
        }
    }

    private fun setupList() {
        val adapter = MemoAdapter(
            onCycleClick = viewModel::cycleStatus,
            onRemoveClick = viewModel::removeMemo,
        )

        binding.memoList.layoutManager = LinearLayoutManager(this)
        binding.memoList.adapter = adapter
    }

    private fun observeState() {
        val adapter = binding.memoList.adapter as MemoAdapter

        viewModel.visibleMemos.observe(this) { memos ->
            adapter.submitList(memos)
            binding.memoCount.text = getString(R.string.memo_count, memos.size)
            binding.emptyState.isVisible = memos.isEmpty()
        }
    }

    private fun validateComposer(): Boolean {
        var isValid = true

        if (binding.titleInput.text.isNullOrBlank()) {
            binding.titleLayout.error = getString(R.string.validation_required)
            isValid = false
        } else {
            binding.titleLayout.error = null
        }

        if (binding.ownerInput.text.isNullOrBlank()) {
            binding.ownerLayout.error = getString(R.string.validation_required)
            isValid = false
        } else {
            binding.ownerLayout.error = null
        }

        if (binding.laneInput.text.isNullOrBlank()) {
            binding.laneLayout.error = getString(R.string.validation_required)
            isValid = false
        } else {
            binding.laneLayout.error = null
        }

        if (binding.summaryInput.text.isNullOrBlank()) {
            binding.summaryLayout.error = getString(R.string.validation_required)
            isValid = false
        } else {
            binding.summaryLayout.error = null
        }

        return isValid
    }

    private fun clearComposer() {
        binding.titleLayout.error = null
        binding.ownerLayout.error = null
        binding.laneLayout.error = null
        binding.summaryLayout.error = null

        binding.titleInput.text?.clear()
        binding.ownerInput.text?.clear()
        binding.laneInput.text?.clear()
        binding.summaryInput.text?.clear()
        binding.statusInput.setText(MemoStatus.DRAFT.label, false)
    }
}
