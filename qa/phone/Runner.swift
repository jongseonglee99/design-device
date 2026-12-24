// 가상 폰 안에서 도는 손. qa/phone.mjs 가 폴더에 놓은 명령을 읽어 누르고, 화면 나무를 돌려준다.
// 판정은 하지 않는다. 가상 폰은 맥의 파일을 그대로 읽고 쓸 수 있어 통신은 파일로 한다(네트워크를 열지 않는다).
import XCTest

final class Runner: XCTestCase {
  var app: XCUIApplication!
  let board = XCUIApplication(bundleIdentifier: "com.apple.springboard")

  func testServe() throws {
    continueAfterFailure = true
    let env = ProcessInfo.processInfo.environment   // 폰 여러 대를 한 번에 띄우므로 폰마다 자기 폴더를 본다
    let dir = URL(fileURLWithPath: env["QA_DIR"] ?? "/tmp/dd-phone").appendingPathComponent(env["SIMULATOR_UDID"] ?? "one")
    try "ready".write(to: dir.appendingPathComponent("ready"), atomically: true, encoding: .utf8)
    var n = 0, idle = Date()
    while Date().timeIntervalSince(idle) < 120 {   // 맥 쪽이 죽으면 2분 뒤 스스로 끝난다
      let req = dir.appendingPathComponent("\(n).req")
      guard let d = try? Data(contentsOf: req), let c = try? JSONSerialization.jsonObject(with: d) as? [String: Any] else { usleep(15_000); continue }
      idle = Date()
      if c["do"] as? String == "quit" { return }
      var out: [String: Any]
      do { out = try run(c) } catch { out = ["error": "\(error)"] }
      let data = try JSONSerialization.data(withJSONObject: out)
      try data.write(to: dir.appendingPathComponent("\(n).res"), options: .atomic)
      n += 1; idle = Date()
    }
  }

  func num(_ v: Any?) -> Double { (v as? NSNumber)?.doubleValue ?? 0 }
  func at(_ x: Double, _ y: Double) -> XCUICoordinate { app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: x, dy: y)) }

  func node(_ s: XCUIElementSnapshot) -> [String: Any] {
    let f = s.frame
    func r(_ v: CGFloat) -> Double { v.isFinite ? (Double(v) * 10).rounded() / 10 : 0 }
    var o: [String: Any] = ["t": s.elementType.rawValue, "f": [r(f.minX), r(f.minY), r(f.width), r(f.height)]]
    if !s.label.isEmpty { o["l"] = s.label }
    if !s.identifier.isEmpty { o["i"] = s.identifier }
    if let v = s.value, "\(v)" != "" { o["v"] = "\(v)" }
    if let p = s.placeholderValue, !p.isEmpty { o["p"] = p }
    if !s.isEnabled { o["off"] = true }
    if s.isSelected { o["on"] = true }
    if !s.children.isEmpty { o["c"] = s.children.map(node) }
    return o
  }

  func run(_ c: [String: Any]) throws -> [String: Any] {
    switch c["do"] as? String ?? "" {
    case "launch":
      app = XCUIApplication(bundleIdentifier: c["bundle"] as! String)
      app.launchArguments = c["args"] as? [String] ?? []
      app.launch()
      return ["state": app.state.rawValue]
    case "tree":
      guard app.state == .runningForeground else { return ["state": app.state.rawValue] }
      var o: [String: Any] = ["state": app.state.rawValue, "tree": node(try app.snapshot())]
      let a = board.alerts.firstMatch
      if a.exists { o["alert"] = ["label": a.label, "buttons": a.buttons.allElementsBoundByIndex.map { b in ["l": b.label, "x": Double(b.frame.midX), "y": Double(b.frame.midY)] as [String: Any] }] }
      return o
    case "press":   // 폰의 허락 창. 이름으로 누르면 몇십 초씩 기다리는 일이 있어 자리로 누른다
      board.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: num(c["x"]), dy: num(c["y"]))).tap(); return [:]
    case "tap": at(num(c["x"]), num(c["y"])).tap(); return [:]
    case "drag":
      at(num(c["x"]), num(c["y"])).press(forDuration: 0.02, thenDragTo: at(num(c["x2"]), num(c["y2"])), withVelocity: .fast, thenHoldForDuration: 0); return [:]
    case "type": app.typeText(c["text"] as! String); return [:]
    case "shot": try XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: c["path"] as! String)); return [:]
    case "audit":
      var found: [[String: Any]] = []
      try app.performAccessibilityAudit(for: [.contrast, .textClipped, .hitRegion, .sufficientElementDescription, .dynamicType]) { i in
        let e = i.element, has = e?.exists ?? false, f = has ? e!.frame : .zero
        found.append(["type": i.auditType.rawValue, "say": i.compactDescription, "l": has ? e!.label : "", "t": has ? e!.elementType.rawValue : 0, "f": [Double(f.minX), Double(f.minY), Double(f.width), Double(f.height)]])
        return true
      }
      return ["found": found]
    default: return ["error": "모르는 명령"]
    }
  }
}
