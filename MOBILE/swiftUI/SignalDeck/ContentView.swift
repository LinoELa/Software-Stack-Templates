import SwiftUI

struct ContentView: View {
    @ObservedObject var viewModel: MemoBoardViewModel

    var body: some View {
        MemoBoardView(viewModel: viewModel)
    }
}

#Preview {
    ContentView(viewModel: MemoBoardViewModel())
}
