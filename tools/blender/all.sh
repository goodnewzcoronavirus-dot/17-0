set -e
cd /home/claude/bl2; mkdir -p /tmp/w2/r
python3 assemble.py >/tmp/as.log 2>&1 || (tail -5 /tmp/as.log; exit 1); python3 shapes.py; python3 gen.py >/tmp/gen.log 2>&1 || (tail -6 /tmp/gen.log; exit 1); grep "moved\|nan" /tmp/gen.log
python3 tex_cloth.py 2>/dev/null; python3 pack.py /tmp/w2/r/ 2>&1 | tail -5
