import SwiftUI

struct StatusPill: View {
    let status: MemoStatus

    var body: some View {
        Text(status.label)
            .font(.caption.weight(.semibold))
            .padding(.horizontal, 12)
            .padding(.vertical, 8)
            .foregroundStyle(status.inkColor)
            .background(status.surfaceColor)
            .clipShape(Capsule())
    }
}

#Preview {
    StatusPill(status: .ready)
}
