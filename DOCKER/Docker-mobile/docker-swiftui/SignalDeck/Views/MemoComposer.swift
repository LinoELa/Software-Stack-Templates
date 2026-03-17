import SwiftUI

struct MemoComposer: View {
    @Binding var draft: MemoDraft
    let onSubmit: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Create memo")
                .font(.headline)
                .foregroundStyle(Color(red: 0.09, green: 0.20, blue: 0.30))

            TextField("Memo title", text: $draft.title)
                .textFieldStyle(.roundedBorder)

            HStack(spacing: 12) {
                TextField("Owner", text: $draft.owner)
                    .textFieldStyle(.roundedBorder)
                TextField("Lane", text: $draft.lane)
                    .textFieldStyle(.roundedBorder)
            }

            TextField("Summary", text: $draft.summary, axis: .vertical)
                .textFieldStyle(.roundedBorder)
                .lineLimit(3...6)

            Picker("Initial status", selection: $draft.status) {
                ForEach(MemoStatus.allCases) { status in
                    Text(status.label).tag(status)
                }
            }
            .pickerStyle(.segmented)

            HStack {
                Spacer()
                Button("Add memo", action: onSubmit)
                    .buttonStyle(.borderedProminent)
                    .tint(Color(red: 0.06, green: 0.46, blue: 0.43))
                    .disabled(!draft.isValid)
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
    MemoComposer(draft: .constant(MemoDraft()), onSubmit: {})
        .padding()
        .background(Color(red: 0.96, green: 0.94, blue: 0.91))
}
