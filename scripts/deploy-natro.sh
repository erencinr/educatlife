#!/usr/bin/env bash
# Siteyi derleyip Natro hostinge FTP ile yükler.
# Kullanım:  ./scripts/deploy-natro.sh
# FTP şifresi çalışırken sorulur; hiçbir dosyaya kaydedilmez.
set -euo pipefail

FTP_HOST="${FTP_HOST:-94.73.147.77}"
FTP_USER="${FTP_USER:?FTP_USER ortam değişkenini ver: FTP_USER=kullanici ./scripts/deploy-natro.sh}"
REMOTE_DIR="${REMOTE_DIR:-.}"   # Natro: FTP kök klasörü aynı zamanda web kökü

cd "$(dirname "$0")/.."

echo "→ Site derleniyor..."
npm run build

echo "→ dist/client → $FTP_HOST:/$REMOTE_DIR yükleniyor (şifre sorulacak)..."
lftp -c "
set ftp:ssl-allow yes
set ssl:verify-certificate no
set net:max-retries 2
set net:timeout 20
open -u '$FTP_USER' $FTP_HOST
mirror --reverse --verbose --parallel=4 --exclude-glob .DS_Store dist/client/ $REMOTE_DIR/
"

echo "✓ Yükleme bitti: http://educatlife.com"
