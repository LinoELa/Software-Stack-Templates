import SwiftUI

@main
struct SignalDeckApp: App {
    @StateObject private var viewModel = MemoBoardViewModel()

    var body: some Scene {
        WindowGroup {
            ContentView(viewModel: viewModel)
        }
    }
}
