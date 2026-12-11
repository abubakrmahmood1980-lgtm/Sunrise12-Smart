import Foundation
import WebKit

/// Serves bundled offline Sunrise 12 Smart assets cleanly over `sunrise12://app/...`
/// so localStorage, HD book photos, and all 21 Grammar Infographics work 100% offline on iPhone & iPad.
final class OfflineSchemeHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "sunrise12"
    private let wwwRootURL: URL

    override init() {
        if let bundled = Bundle.main.url(forResource: "www", withExtension: nil) {
            self.wwwRootURL = bundled.standardizedFileURL
        } else {
            self.wwwRootURL = Bundle.main.bundleURL.appendingPathComponent("www", isDirectory: true).standardizedFileURL
        }
        super.init()
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(NSError(domain: NSURLErrorDomain, code: NSURLErrorBadURL))
            return
        }

        var relPath = url.path
        if relPath.hasPrefix("/") { relPath.removeFirst() }
        if relPath.isEmpty || relPath.hasSuffix("/") { relPath += "index.html" }

        // Prevent directory traversal outside bundled www/
        let candidate = wwwRootURL.appendingPathComponent(relPath).standardizedFileURL
        guard candidate.path.hasPrefix(wwwRootURL.path),
              FileManager.default.fileExists(atPath: candidate.path),
              let data = try? Data(contentsOf: candidate) else {
            let notFound = HTTPURLResponse(
                url: url,
                statusCode: 404,
                httpVersion: "HTTP/1.1",
                headerFields: ["Content-Type": "text/plain; charset=utf-8"]
            )!
            urlSchemeTask.didReceive(notFound)
            urlSchemeTask.didReceive(Data("Not Found".utf8))
            urlSchemeTask.didFinish()
            return
        }

        let mime = Self.mimeType(for: candidate.pathExtension.lowercased())
        let headers: [String: String] = [
            "Content-Type": mime,
            "Content-Length": String(data.count),
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache"
        ]
        let response = HTTPURLResponse(
            url: url,
            statusCode: 200,
            httpVersion: "HTTP/1.1",
            headerFields: headers
        )!
        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        // Synchronous in-memory asset delivery completes immediately.
    }

    private static func mimeType(for ext: String) -> String {
        switch ext {
        case "html", "htm": return "text/html; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "js": return "application/javascript; charset=utf-8"
        case "json", "webmanifest": return "application/json; charset=utf-8"
        case "jpg", "jpeg": return "image/jpeg"
        case "png": return "image/png"
        case "webp": return "image/webp"
        case "svg": return "image/svg+xml"
        case "woff2": return "font/woff2"
        default: return "application/octet-stream"
        }
    }
}
