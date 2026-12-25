#!/usr/bin/env bash
# CI 帮助脚本：跑一套 Playwright 测试，日志落盘；失败时把 FAIL / 异常的关键行塞进 Actions 的 error annotation
# （job 页面不登录也能看到 annotation 文本）；同时把摘要追加到 GITHUB_STEP_SUMMARY。
# 用法：bash tools/ci_run.sh tools/pw_v65_rt.py rt
set -uo pipefail
py="$1"; name="$2"
log="${XZLOG:-/tmp/xzlog}/${name}.log"
mkdir -p "$(dirname "$log")"
python -u "$py" 2>&1 | tee "$log"
rc=${PIPESTATUS[0]}
if [ "$rc" -ne 0 ]; then
  msg=$(grep -aE '^(FAIL|==== )|Traceback|[A-Za-z]+Error|Exception|Timeout|assert|超时' "$log" | sed 's/%/%25/g; s/\r//g' | cut -c1-220 | tail -8 | paste -sd'|' -)
  [ -n "$msg" ] || msg=$(tail -6 "$log" | sed 's/%/%25/g' | cut -c1-220 | paste -sd'|' -)
  echo "::error title=xz-${name} rc=${rc}::${msg}"
  [ -n "${GITHUB_STEP_SUMMARY:-}" ] && printf '### xz-%s FAILED (rc=%s)\n```\n%s\n```\n' "$name" "$rc" "${msg//|/$'\n'}" >> "$GITHUB_STEP_SUMMARY"
  exit "$rc"
fi
