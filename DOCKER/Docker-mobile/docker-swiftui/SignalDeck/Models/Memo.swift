import Foundation
import SwiftUI

enum MemoStatus: String, CaseIterable, Identifiable {
    case draft
    case working
    case ready
    case archived

    var id: String { rawValue }

    var label: String {
        switch self {
        case .draft:
            return "Draft"
        case .working:
            return "Working"
        case .ready:
            return "Ready"
        case .archived:
            return "Archived"
        }
    }

    var surfaceColor: Color {
        switch self {
        case .draft:
            return Color(red: 0.89, green: 0.93, blue: 0.97)
        case .working:
            return Color(red: 1.0, green: 0.95, blue: 0.84)
        case .ready:
            return Color(red: 0.84, green: 0.96, blue: 0.90)
        case .archived:
            return Color(red: 0.90, green: 0.89, blue: 0.93)
        }
    }

    var inkColor: Color {
        switch self {
        case .draft:
            return Color(red: 0.13, green: 0.27, blue: 0.40)
        case .working:
            return Color(red: 0.47, green: 0.30, blue: 0.00)
        case .ready:
            return Color(red: 0.10, green: 0.42, blue: 0.26)
        case .archived:
            return Color(red: 0.35, green: 0.33, blue: 0.41)
        }
    }

    var next: MemoStatus {
        switch self {
        case .draft:
            return .working
        case .working:
            return .ready
        case .ready:
            return .archived
        case .archived:
            return .draft
        }
    }
}

struct MemoDraft {
    var title = ""
    var owner = ""
    var lane = ""
    var summary = ""
    var status: MemoStatus = .draft

    var isValid: Bool {
        !title.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty &&
        !owner.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty &&
        !lane.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty &&
        !summary.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }
}

struct Memo: Identifiable, Equatable {
    let id: String
    let title: String
    let owner: String
    let lane: String
    let summary: String
    let status: MemoStatus
    let updatedAt: String

    static func from(_ draft: MemoDraft) -> Memo {
        let slug = draft.title.lowercased().replacingOccurrences(of: " ", with: "-")
        return Memo(
            id: "\(slug)-\(Int(Date().timeIntervalSince1970))",
            title: draft.title,
            owner: draft.owner,
            lane: draft.lane,
            summary: draft.summary,
            status: draft.status,
            updatedAt: "Updated just now"
        )
    }

    static let demoMemos: [Memo] = [
        Memo(
            id: "memo-1",
            title: "Tighten the onboarding copy",
            owner: "Lina",
            lane: "Experience",
            summary: "Keep the hero focused on the first successful action instead of the full roadmap.",
            status: .ready,
            updatedAt: "Updated today at 08:30"
        ),
        Memo(
            id: "memo-2",
            title: "Clarify the health response",
            owner: "Jon",
            lane: "Platform",
            summary: "Make the baseline API starter return a predictable status shape for docs and tests.",
            status: .working,
            updatedAt: "Updated today at 10:00"
        ),
        Memo(
            id: "memo-3",
            title: "Archive January prototype",
            owner: "Marta",
            lane: "Research",
            summary: "Preserve the learnings, but move the experiment out of the active backlog.",
            status: .archived,
            updatedAt: "Updated yesterday at 17:40"
        )
    ]
}
