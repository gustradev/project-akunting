#!/usr/bin/env sh
set -e

BRAND_JSON="/workspace/branding/brand.json"
if [ ! -f "$BRAND_JSON" ]; then
  echo "brand.json tidak ditemukan, skip branding ERPNext"
  exit 0
fi

echo "Menerapkan branding ERPNext dari $BRAND_JSON"
# Placeholder untuk penyalinan CSS/template ERPNext sesuai app custom Frappe.
# Implementasi final bisa dilakukan lewat custom app Frappe hooks.
