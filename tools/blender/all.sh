set -e
cd /home/claude/bl2; python3 assemble.py >/tmp/as.log 2>&1; python3 cal.py; python3 gen.py >/tmp/gen.log 2>&1 || (tail -5 /tmp/gen.log; exit 1); python3 tex_cloth.py 2>/dev/null; python3 pack.py /home/claude/game/r/ 2>&1 | tail -6
