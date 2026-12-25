from pathlib import Path


OUTPUT = Path(__file__).parent.parent / "public" / "muhiyadiin-abdirashiid-cv.pdf"
ops: list[str] = []


def rect(x: int, y: int, w: int, h: int, color: tuple[float, float, float]) -> None:
    r, g, b = color
    ops.append(f"q {r:.3f} {g:.3f} {b:.3f} rg {x} {y} {w} {h} re f Q")


def text(value: str, x: int, y: int, size: int = 9, font: str = "F1", color=(0.20, 0.22, 0.24)) -> None:
    safe = value.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
    r, g, b = color
    ops.append(f"{r:.3f} {g:.3f} {b:.3f} rg BT /{font} {size} Tf 1 0 0 1 {x} {y} Tm ({safe}) Tj ET")


def section(label: str, x: int, y: int, width: int) -> None:
    text(label.upper(), x, y, 11, "F2", (0.20, 0.23, 0.25))
    ops.append(f"0.37 0.42 0.45 RG 0.8 w {x} {y - 8} m {x + width} {y - 8} l S")


# Header and two-column page
rect(0, 0, 595, 842, (1, 1, 1))
rect(0, 0, 6, 842, (0.12, 0.14, 0.15))
rect(6, 690, 589, 152, (0.83, 0.87, 0.89))
rect(6, 0, 220, 690, (0.83, 0.87, 0.89))
text("MUHIYADIIN RASHID", 215, 762, 25, "F2", (0.23, 0.25, 0.26))
text("SOFTWARE & ELECTRICAL ENGINEERING", 217, 737, 9, "F2", (0.32, 0.35, 0.36))

# Left column
lx = 38
section("Contact", lx, 655, 176)
text("+252-063 631523", lx, 630)
text("muhiyadiinrashiid9@gmail.com", lx, 611, 8)
text("Isomiland St., Hargeisa", lx, 592)

section("Education", lx, 550, 176)
text("Electrical Engineering & Solar System", lx, 526, 8, "F2")
text("Havyoco", lx, 508, 9, "F2")
text("2025-2026", lx, 492, 8, "F1", (0.40, 0.43, 0.44))
text("IT & Software Engineering", lx, 459, 8, "F2")
text("Golis University", lx, 441, 9, "F2")
text("Senior", lx, 425)

section("Skills", lx, 383, 176)
for y, skill in zip((359, 337, 315, 293), ("Electrical engineering", "Solar system", "Software engineering", "Databases")):
    text("- " + skill, lx, y)

section("Languages", lx, 248, 176)
text("English", lx, 224)
text("Somali", lx, 202)

# Main column
rx = 255
rw = 306
section("About me", rx, 655, rw)
about = [
    "A highly motivated and ambitious final-year Software",
    "Engineering student with a strong foundation in full-stack",
    "web development, mobile application development, solar",
    "power systems, electrical engineering, and information",
    "technology. Skilled in designing and developing responsive",
    "web applications using modern technologies and MySQL.",
    "Possesses practical experience in solar power system",
    "installation, electrical wiring and building electrical",
    "systems, graphic design, and video editing. Passionate",
    "about solving real-world problems through innovative",
    "software and engineering solutions while continuously",
    "learning emerging technologies. Committed to delivering",
    "high-quality, efficient, and reliable solutions with strong",
    "analytical, teamwork, and communication skills.",
]
for i, line in enumerate(about):
    text(line, rx, 632 - 14 * i, 8)

section("Work experience", rx, 421, rw)
text("Full-Stack Software Developer (Academic Projects)", rx, 397, 8, "F2")
text("2024 - Present", rx, 381, 8, "F1", (0.40, 0.43, 0.44))
for i, line in enumerate(("Built secure RESTful APIs, authentication systems,", "and responsive user interfaces following MVC architecture.", "Used Git and GitHub for version control, testing, debugging,", "and project collaboration.")):
    text(line, rx + 8, 361 - i * 14, 8)
text("Sales Agent", rx, 293, 9, "F2")
text("Assisted customers with product information and", rx + 8, 275, 8)
text("recommended suitable solutions.", rx + 8, 261, 8)
text("Aug 2024 - Jul 2026", rx + 8, 245, 8, "F1", (0.40, 0.43, 0.44))

section("References", rx, 205, rw)
text("Estelle Darcy", rx, 178, 10, "F2")
text("Phone: 252-63 6315723", rx, 155, 8, "F2")
text("Email: muhiyadiinrashiid9@gmail.com", rx, 140, 8)
text("Muhiyadiin Rashid  |  Curriculum Vitae", rx, 25, 7, "F1", (0.50, 0.52, 0.53))

content = "\n".join(ops).encode("ascii")
objects = [
    b"<< /Type /Catalog /Pages 2 0 R >>",
    b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    b"<< /Length " + str(len(content)).encode("ascii") + b" >>\nstream\n" + content + b"\nendstream",
]
pdf = bytearray(b"%PDF-1.4\n%CV\n")
offsets = [0]
for index, obj in enumerate(objects, start=1):
    offsets.append(len(pdf))
    pdf.extend(f"{index} 0 obj\n".encode("ascii"))
    pdf.extend(obj + b"\nendobj\n")
xref = len(pdf)
pdf.extend(f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode("ascii"))
for offset in offsets[1:]:
    pdf.extend(f"{offset:010d} 00000 n \n".encode("ascii"))
pdf.extend(f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode("ascii"))
OUTPUT.write_bytes(pdf)
print(OUTPUT)
