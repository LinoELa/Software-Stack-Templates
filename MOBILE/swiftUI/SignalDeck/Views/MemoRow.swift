import SwiftUI

struct MemoRow: View {
    let memo: Memo
    let onCycle: () -> Void
    let onRemove: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            HStack(alignment: .top, spacing: 12) {
                VStack(alignment: .leading, spacing: 8) {
                    Text(memo.title)
                        .font(.headline)
                        .foregroundStyle(Color(red: 0.09, green: 0.20, blue: 0.30))
                    Text(memo.summary)
                        .font(.subheadline)
                        .foregroundStyle(Color(red: 0.36, green: 0.42, blue: 0.49))
                }

                Spacer(minLength: 0)
                StatusPill(status: memo.status)
            }

            Text("\(memo.owner) · \(memo.lane)")
                .font(.footnote.weight(.semibold))
                .foregroundStyle(Color(red: 0.36, green: 0.42, blue: 0.49))

            Text(memo.updatedAt)
                .font(.footnote)
                .foregroundStyle(Color(red: 0.36, green: 0.42, blue: 0.49))

            HStack {
                Button("Remove", role: .destructive, action: onRemove)
                    .buttonStyle(.borderless)

                Spacer()

                Button("Cycle status", action: onCycle)
                    .buttonStyle(.bordered)
                    .tint(Color(red: 0.09, green: 0.20, blue: 0.30))
            }
        }
        .padding(18)
        .background(Color.white)
        .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 24, style: .continuous)
                .stroke(Color(red: 0.85, green: 0.82, blue: 0.78), lineWidth: 1)
        )
    }
}

#Preview {
    MemoRow(memo: Memo.demoMemos[0], onCycle: {}, onRemove: {})
        .padding()
        .background(Color(red: 0.96, green: 0.94, blue: 0.91))
}
