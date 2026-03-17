import SwiftUI

struct MemoBoardView: View {
    @ObservedObject var viewModel: MemoBoardViewModel

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Signal Deck")
                            .font(.system(size: 34, weight: .bold, design: .rounded))
                            .foregroundStyle(Color(red: 0.09, green: 0.20, blue: 0.30))
                        Text("SwiftUI starter with searchable memos, status cycles and a calm editorial baseline.")
                            .font(.body)
                            .foregroundStyle(Color(red: 0.36, green: 0.42, blue: 0.49))
                    }

                    MemoComposer(draft: $viewModel.draft) {
                        viewModel.addMemo()
                    }

                    Picker("Filter", selection: $viewModel.statusFilter) {
                        Text("All").tag(MemoStatus?.none)
                        ForEach(MemoStatus.allCases) { status in
                            Text(status.label).tag(Optional(status))
                        }
                    }
                    .pickerStyle(.segmented)

                    Text("Visible memos: \(viewModel.visibleMemos.count)")
                        .font(.footnote.weight(.semibold))
                        .foregroundStyle(Color(red: 0.36, green: 0.42, blue: 0.49))

                    if viewModel.visibleMemos.isEmpty {
                        Text("No memos match the current filters.")
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 40)
                            .foregroundStyle(Color(red: 0.36, green: 0.42, blue: 0.49))
                    } else {
                        LazyVStack(spacing: 14) {
                            ForEach(viewModel.visibleMemos) { memo in
                                MemoRow(
                                    memo: memo,
                                    onCycle: { viewModel.cycleStatus(for: memo) },
                                    onRemove: { viewModel.removeMemo(memo) }
                                )
                            }
                        }
                    }
                }
                .padding(20)
            }
            .background(Color(red: 0.96, green: 0.94, blue: 0.91))
            .navigationBarHidden(true)
            .searchable(text: $viewModel.query, prompt: "Search memos")
        }
    }
}

#Preview {
    MemoBoardView(viewModel: MemoBoardViewModel())
}
