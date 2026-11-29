// Optional macOS authoring utility. The generated PNG is committed; builds need only Node.js.
import AppKit
let width: CGFloat = 1200, height: CGFloat = 630
func color(_ hex: UInt32) -> NSColor { NSColor(srgbRed: CGFloat((hex >> 16) & 255)/255, green: CGFloat((hex >> 8) & 255)/255, blue: CGFloat(hex & 255)/255, alpha: 1) }
let bg=color(0x12251D), ink=color(0xF2F6EF), muted=color(0xB5C6B7), accent=color(0xADD5A6), line=color(0x3A5142), surface=color(0x1C3427)
let image=NSImage(size:NSSize(width:width,height:height));image.lockFocus()
bg.setFill();NSRect(x:0,y:0,width:width,height:height).fill()
func rect(_ x:CGFloat,_ y:CGFloat,_ w:CGFloat,_ h:CGFloat,_ fill:NSColor,_ stroke:NSColor?=nil,_ radius:CGFloat=0){let p=NSBezierPath(roundedRect:NSRect(x:x,y:height-y-h,width:w,height:h),xRadius:radius,yRadius:radius);fill.setFill();p.fill();if let c=stroke{c.setStroke();p.lineWidth=1.5;p.stroke()}}
func text(_ s:String,_ x:CGFloat,_ y:CGFloat,_ w:CGFloat,_ size:CGFloat,_ c:NSColor,_ weight:NSFont.Weight = .regular){let style=NSMutableParagraphStyle();style.lineBreakMode = .byClipping;let attrs:[NSAttributedString.Key:Any]=[.font:NSFont.systemFont(ofSize:size,weight:weight),.foregroundColor:c,.paragraphStyle:style];(s as NSString).draw(in:NSRect(x:x,y:height-y-size*1.35,width:w,height:size*1.35),withAttributes:attrs)}
func segment(_ pts:[NSPoint],_ c:NSColor){let p=NSBezierPath();for (i,point) in pts.enumerated(){let q=NSPoint(x:point.x,y:height-point.y);if i==0{p.move(to:q)}else{p.line(to:q)}};c.setStroke();p.lineWidth=2;p.stroke()}
rect(64,57,14,14,accent,nil,2);rect(84,77,14,14,accent,nil,2);segment([NSPoint(x:78,y:64),NSPoint(x:91,y:64),NSPoint(x:91,y:77)],accent)
text("integrationfirst",115,48,600,34,ink,.semibold);text("E N G I N E E R I N G",117,94,600,13,muted,.medium)
text("Execute your",64,178,720,66,ink,.medium)
text("integrations.",64,254,720,66,ink,.medium)
text("Before you implement.",66,346,740,43,accent,.medium)
text("Shared executable intent for engineers",68,424,700,23,muted)
text("and AI coding agents.",68,459,700,23,muted)
// Diagram: neutral service boundaries connected by shared contracts.
for x in stride(from:CGFloat(820),through:1140,by:24){for y in stride(from:CGFloat(160),through:470,by:24){rect(x,y,2,2,line)}}
segment([NSPoint(x:889,y:238),NSPoint(x:1089,y:238),NSPoint(x:1089,y:391),NSPoint(x:889,y:391),NSPoint(x:889,y:238)],line)
for (x,y,name) in [(CGFloat(796),CGFloat(206),"Order"),(CGFloat(991),CGFloat(206),"Inventory"),(CGFloat(796),CGFloat(359),"Payment"),(CGFloat(991),CGFloat(359),"Shipping")]{rect(x,y,145,65,surface,line,5);text(name,x+16,y+19,125,19,ink,.medium);rect(x+122,y+13,6,6,accent,nil,3)}
rect(895,293,140,36,bg,line,18);text("CONTRACTS",909,301,120,14,accent,.medium)
segment([NSPoint(x:64,y:548),NSPoint(x:1136,y:548)],line)
text("Build independently. Integrate confidently. Govern continuously.",64,572,900,18,muted)
text("integrationfirst.org",950,572,220,18,accent)
image.unlockFocus()
let rep=NSBitmapImageRep(data:image.tiffRepresentation!)!
let output=CommandLine.arguments.count>1 ? CommandLine.arguments[1] : "src/assets/social-preview-v1.png"
try rep.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:output))
print(output)
