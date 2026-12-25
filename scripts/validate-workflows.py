import json
import os
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NICHES_DIR = ROOT / "solutions" / "niches"
SCENARIOS_JS = ROOT / "js" / "workflow-scenarios.js"

EXPECTED_NICHES = [
    # Clinics & Healthcare (5)
    "medspas-aesthetic-clinics.html",
    "dental-orthodontic-practices.html",
    "chiropractic-physical-therapy-clinics.html",
    "dermatology-wellness-clinics.html",
    "outpatient-specialty-clinics.html",
    # Home Services (7)
    "hvac.html",
    "plumbing.html",
    "electrical.html",
    "roofing.html",
    "pest-control.html",
    "landscaping-lawn-care.html",
    "cleaning-services.html",
    # Legal Consulting (5)
    "personal-injury-law-firms.html",
    "family-law-firms.html",
    "immigration-corporate-legal-practices.html",
    "criminal-defense-firms.html",
    "real-estate-estate-planning-attorneys.html",
    # Real Estate (5)
    "residential-real-estate-brokerages.html",
    "commercial-real-estate-teams.html",
    "property-management-companies.html",
    "real-estate-investors-wholesalers.html",
    "mortgage-title-services.html",
    # B2B Agencies (5)
    "marketing-leadgen-agencies.html",
    "web-app-development-agencies.html",
    "pr-branding-agencies.html",
    "b2b-saas-growth-agencies.html",
    "recruitment-staffing-agencies.html",
    # Automotive Repair (5)
    "auto-repair-collision-shops.html",
    "dealership-service-centers.html",
    "mobile-mechanics.html",
    "tire-alignment-shops.html",
    "fleet-maintenance.html",
]


class StructureParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.ids = []
        self.h1_count = 0
        self.main_count = 0
        self.header_count = 0
        self.footer_count = 0
        self.workflow_scenarios = []
        self.workflow_steps = 0
        self.pricing_panels = 0
        self.faq_sections = 0
        self.breadcrumbs = 0
        self.assets = []

    def handle_starttag(self, tag, attrs):
        attr_dict = dict(attrs)
        self.tags.append(tag)
        if "id" in attr_dict:
            self.ids.append(attr_dict["id"])
        if tag == "h1":
            self.h1_count += 1
        elif tag == "main":
            self.main_count += 1
        elif tag == "header":
            self.header_count += 1
        elif tag == "footer":
            self.footer_count += 1
        elif tag == "nav":
            aria = attr_dict.get("aria-label", "").lower()
            cls = attr_dict.get("class", "").lower()
            if "breadcrumb" in aria or "breadcrumb" in cls:
                self.breadcrumbs += 1
        if "data-workflow-scenario" in attr_dict:
            self.workflow_scenarios.append(attr_dict["data-workflow-scenario"])
        if "data-wf-step" in attr_dict:
            self.workflow_steps += 1
        cls = attr_dict.get("class", "")
        if "pricing-panel" in cls.split():
            self.pricing_panels += 1
        if "faq-list" in cls.split() or "faq-section" in cls.split():
            self.faq_sections += 1
        if tag in ("img", "script", "link"):
            src = attr_dict.get("src") or attr_dict.get("href")
            if src and not src.startswith(("http://", "https://", "data:", "mailto:", "tel:", "#")):
                self.assets.append(src)


def extract_scenarios_js():
    if not SCENARIOS_JS.exists():
        return None, ["Missing js/workflow-scenarios.js"]
    text = SCENARIOS_JS.read_text(encoding="utf-8")
    # Extract scenario keys from `window.LEADS2CAP_WORKFLOW_SCENARIOS = { ... };`
    # Use a simple regex for top-level keys inside the object
    keys = re.findall(r'^\s{2,4}"([a-z0-9-]+)":\s*\{', text, flags=re.MULTILINE)
    if not keys:
        keys = re.findall(r"^\s{2,4}'([a-z0-9-]+)':\s*\{", text, flags=re.MULTILINE)
    if not keys:
        keys = re.findall(r"^\s{2,4}([a-z0-9-]+):\s*\{", text, flags=re.MULTILINE)
    return set(keys), []


def main():
    errors = []
    if not NICHES_DIR.exists():
        print(f"ERROR: {NICHES_DIR} does not exist")
        sys.exit(1)

    actual_files = sorted(p.name for p in NICHES_DIR.glob("*.html"))
    if len(actual_files) != 32:
        errors.append(f"Expected 32 HTML files in solutions/niches/, found {len(actual_files)}")

    missing_files = set(EXPECTED_NICHES) - set(actual_files)
    extra_files = set(actual_files) - set(EXPECTED_NICHES)
    if missing_files:
        errors.append(f"Missing expected files: {sorted(missing_files)}")
    if extra_files:
        errors.append(f"Unexpected extra files: {sorted(extra_files)}")

    scenario_keys, js_errs = extract_scenarios_js()
    errors.extend(js_errs)
    if scenario_keys is not None:
        print(f"Found {len(scenario_keys)} scenario keys in js/workflow-scenarios.js")

    results = []
    seen_scenarios = {}

    for fname in EXPECTED_NICHES:
        fpath = NICHES_DIR / fname
        if not fpath.exists():
            results.append((fname, "FAIL", "Missing file"))
            continue

        try:
            raw = fpath.read_text(encoding="utf-8")
        except UnicodeDecodeError as e:
            results.append((fname, "FAIL", f"UTF-8 decode error: {e}"))
            continue

        parser = StructureParser()
        parser.feed(raw)

        file_errs = []
        # Check single document tags
        if raw.lower().count("<!doctype html>") != 1:
            file_errs.append("doctype!=1")
        if parser.tags.count("html") != 1:
            file_errs.append(f"html={parser.tags.count('html')}")
        if parser.tags.count("head") != 1:
            file_errs.append(f"head={parser.tags.count('head')}")
        if parser.tags.count("body") != 1:
            file_errs.append(f"body={parser.tags.count('body')}")
        if parser.main_count != 1:
            file_errs.append(f"main={parser.main_count}")
        if parser.h1_count != 1:
            file_errs.append(f"h1={parser.h1_count}")
        if parser.header_count != 1:
            file_errs.append(f"header={parser.header_count}")
        if parser.footer_count != 1:
            file_errs.append(f"footer={parser.footer_count}")
        if parser.breadcrumbs != 1:
            file_errs.append(f"breadcrumb={parser.breadcrumbs}")
        if parser.pricing_panels != 1:
            file_errs.append(f"pricing_panel={parser.pricing_panels}")

        # Duplicate IDs
        dup_ids = [i for i in set(parser.ids) if parser.ids.count(i) > 1]
        if dup_ids:
            file_errs.append(f"dup_ids={dup_ids}")

        # Workflow scenario
        if len(parser.workflow_scenarios) != 1:
            file_errs.append(f"wf_scenarios={len(parser.workflow_scenarios)}")
        else:
            sc = parser.workflow_scenarios[0]
            if sc in seen_scenarios:
                file_errs.append(f"dup_scenario={sc} (also in {seen_scenarios[sc]})")
            seen_scenarios[sc] = fname
            if scenario_keys is not None and sc not in scenario_keys:
                file_errs.append(f"missing_scenario_key={sc}")

        if parser.workflow_steps != 4:
            file_errs.append(f"wf_steps={parser.workflow_steps}")

        # Pricing checks
        if "$759/month" not in raw:
            file_errs.append("missing $759/month")
        if "$607/month" not in raw:
            file_errs.append("missing $607/month")
        if "$1,500" not in raw:
            file_errs.append("missing $1,500")

        # MedSpa leak check for non-MedSpa pages
        if fname != "medspas-aesthetic-clinics.html":
            for leak in ("Radiance MedSpa", "Sarah Mitchell", "Botox"):
                if leak in raw:
                    file_errs.append(f"medspa_leak={leak}")

        # Asset path check
        for asset in parser.assets:
            clean_asset = asset.split("?")[0].split("#")[0]
            if clean_asset.startswith("/"):
                resolved = (ROOT / clean_asset.lstrip("/")).resolve()
            else:
                resolved = (fpath.parent / clean_asset).resolve()
            if not resolved.exists():
                file_errs.append(f"broken_asset={asset}")

        if file_errs:
            results.append((fname, "FAIL", "; ".join(file_errs)))
            errors.append(f"{fname}: {'; '.join(file_errs)}")
        else:
            results.append((fname, "PASS", f"scenario={parser.workflow_scenarios[0]}"))

    print("\n--- 32 SUB-NICHE VALIDATION SUMMARY ---")
    for fname, status, detail in results:
        print(f"{status:4s} | {fname:45s} | {detail}")

    print(f"\nTotal files checked: {len(results)}")
    print(f"Total errors: {len(errors)}")
    if errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
