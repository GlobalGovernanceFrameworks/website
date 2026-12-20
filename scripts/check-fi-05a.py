"""Check FI-05A source and download parity. Requires Python 3 and pdftotext."""

from pathlib import Path
import re
import subprocess
from xml.etree import ElementTree
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
TOOLS = ROOT / 'static/frameworks/tools'
FINANCE = TOOLS / 'financial-systems'
WORK = TOOLS / 'work-in-liberation'
KIT = WORK / 'Work_in_Liberation-Community_work_team_starter_kit'
CATALYST = ROOT / 'documentation/ggf-operating-system/ggf-catalyst'
GUIDES = (
    'hearts-technical-spec', 'hearts-toolkit', 'love-ledger-guide',
    'proof-of-care', 'quick-guide', 'quick-guide-medium', 'quick-guide-youth',
    'transition-guide', 'translation-layer', 'validator-training',
)


def require(ok, label):
    if not ok:
        raise SystemExit(f'FI-05A check failed for {label}')


def words(s):
    """Ignore Markdown emphasis, punctuation, line wrapping and list markers."""
    return re.sub(r'[\W_]+', '', s.casefold())


def check_copy(source, destination):
    content = destination.read_text(encoding='utf-8')
    require(content.partition('\n\n')[2] == source.read_text(encoding='utf-8'),
            destination)


def check_pdf(source, pdf, climate=False):
    data = subprocess.check_output(['pdftotext', '-enc', 'UTF-8', str(pdf), '-'])
    pdf_text = words(data.decode('utf-8'))
    require(words('FI-05A') in pdf_text, pdf)
    md = source.read_text(encoding='utf-8')
    if climate:
        lines = [s for s in md.splitlines() if s.startswith((
            '**Restoration incentives.', '**Fictional exercise.', '**Financing options.'))]
        require(len(lines) == 3, source)
    else:
        body = md[md.index('\n## '):md.index('\n## Related drafts')]
        lines = [s for s in body.splitlines() if words(s)]
    for line in lines:
        require(words(line) in pdf_text, f'{pdf.name} near {line[:45]}')


def check_editable(md):
    with ZipFile(md.with_suffix('.odt')) as odt:
        xml = ElementTree.fromstring(odt.read('content.xml'))
        body = words(''.join(xml.itertext()))
    for line in md.read_text(encoding='utf-8').split('\n## Related drafts')[0].splitlines():
        # An office editor supplies ordered list numbers at display time.
        require(words(re.sub(r'^\d+\. ', '', line)) in body, f'{md.name} near {line[:45]}')


def check_kit(archive, paths):
    with ZipFile(archive) as kit:
        require(kit.testzip() is None, archive)
        require(len(kit.namelist()) == len(set(kit.namelist())), archive)
        for path in paths:
            name = path.relative_to(archive.parent).as_posix()
            require(kit.read(name) == path.read_bytes(), name)


def main():
    for lang in ('en', 'sv'):
        src = ROOT / 'documentation/onboarding' / lang
        dest = ROOT / 'src/lib/content/get-involved/onboarding' / lang
        for rel in ('foundational/first-love-ledger.md', 'foundational/time-tracking.md',
                    'welcome-kit/work-system-guide.md'):
            check_copy(src / rel, dest / rel)
        check_copy(CATALYST / 'operating-system.md', dest / 'welcome-kit/operating-system.md')

    financial_pdfs = []
    for key in GUIDES:
        stem = key + '-en'
        md = FINANCE / (stem + '.md')
        pdf = md.with_suffix('.pdf')
        require(md.read_bytes() == (FINANCE / 'en' / (stem + '_final.md')).read_bytes(), md)
        require(pdf.read_bytes() == (FINANCE / 'en' / pdf.name).read_bytes(), pdf)
        check_pdf(md, pdf)
        financial_pdfs.append(pdf)
    check_kit(FINANCE / 'implementation-kit-en.zip', financial_pdfs)

    work_files = [KIT / 'README.md']
    guides = [next(KIT.glob(n + '-*.md')) for n in ('1', '4')]
    for md in guides + [WORK / 'work-in-liberation-essentials.md']:
        check_pdf(md, md.with_suffix('.pdf'))
        check_editable(md)
        if md in guides:
            work_files.extend([md, md.with_suffix('.pdf')])
            # The welcome guide's editable version is a separate download.
            if md.name.startswith('4-'):
                work_files.append(md.with_suffix('.odt'))
    check_kit(WORK / 'community-work-team-starter-kit.zip', work_files)

    climate = TOOLS / 'climate-and-energy-governance/en'
    for title in ('action', 'stakeholder'):
        stem = 'climate-energy-' + title + '-guide-en'
        check_pdf(climate / (stem + '_final.md'), climate / (stem + '.pdf'), climate=True)
    print('FI-05A copies agree across onboarding, finance, work and climate.')


if __name__ == '__main__':
    main()
