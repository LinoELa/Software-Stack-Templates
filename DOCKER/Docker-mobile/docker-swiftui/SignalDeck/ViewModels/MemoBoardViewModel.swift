import Combine
import Foundation

final class MemoBoardViewModel: ObservableObject {
    @Published var memos: [Memo] = Memo.demoMemos
    @Published var query = ""
    @Published var statusFilter: MemoStatus? = nil
    @Published var draft = MemoDraft()

    var visibleMemos: [Memo] {
        memos.filter { memo in
            let trimmedQuery = query.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
            let haystack = "\(memo.title) \(memo.owner) \(memo.lane) \(memo.summary)".lowercased()
            let matchesQuery = trimmedQuery.isEmpty || haystack.contains(trimmedQuery)
            let matchesFilter = statusFilter == nil || statusFilter == memo.status
            return matchesQuery && matchesFilter
        }
    }

    func addMemo() {
        guard draft.isValid else {
            return
        }

        memos.insert(Memo.from(draft), at: 0)
        draft = MemoDraft()
    }

    func cycleStatus(for memo: Memo) {
        guard let index = memos.firstIndex(of: memo) else {
            return
        }

        let nextStatus = memos[index].status.next
        memos[index] = Memo(
            id: memos[index].id,
            title: memos[index].title,
            owner: memos[index].owner,
            lane: memos[index].lane,
            summary: memos[index].summary,
            status: nextStatus,
            updatedAt: "Updated just now"
        )
    }

    func removeMemo(_ memo: Memo) {
        memos.removeAll { $0.id == memo.id }
    }
}
