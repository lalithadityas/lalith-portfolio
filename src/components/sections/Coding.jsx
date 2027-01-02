import { useEffect, useMemo, useState } from 'react';
import { FiExternalLink, FiGitBranch } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { SiHackerrank, SiCodechef } from 'react-icons/si';
import HighlightBar from '../common/HighlightBar';
import { codingSection, codingData } from '../../data/coding';

const CYAN = '#22B8FF';
const LIME = '#84FA1F';
const EASY_COLOR = '#4CAF50';
const MEDIUM_COLOR = '#F59E0B';
const HARD_COLOR = '#EF4444';

function getHeatColor(count) {
  if (count <= 0) return '#111611';
  if (count === 1) return '#1E4620';
  if (count <= 3) return '#2E6F32';
  if (count <= 5) return '#46A049';
  return '#6EE76B';
}

function buildCodeChefHeatmap(heatMapArray) {
  const dayCounts = new Map();
  if (Array.isArray(heatMapArray)) {
    heatMapArray.forEach((entry) => {
      if (!entry?.date) return;
      const parts = String(entry.date).split('-');
      if (parts.length !== 3) return;
      const key = `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
      dayCounts.set(key, (dayCounts.get(key) || 0) + Number(entry.value || 0));
    });
  }

  const today = new Date();
  const totalDays = 26 * 7;
  const cols = [];
  let currentCol = [];

  for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
    const d = new Date(
      Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - offset)
    );
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(
      d.getUTCDate()
    ).padStart(2, '0')}`;
    currentCol.push({ key, count: dayCounts.get(key) || 0 });
    if (currentCol.length === 7) {
      cols.push(currentCol);
      currentCol = [];
    }
  }
  if (currentCol.length > 0) cols.push(currentCol);

  const startD = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - (totalDays - 1))
  );
  const fmt = (d) => `${d.getUTCFullYear()}.${d.getUTCMonth() + 1}.${d.getUTCDate()}`;

  return {
    cols,
    startLabel: fmt(startD),
    endLabel: fmt(today),
    hasData: dayCounts.size > 0,
  };
}

function TerminalCardShell({ href, className = '', children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`
        group relative block rounded-[20px] bg-[#111111] p-[4px] border-[3.5px] border-[#111111] no-underline
        shadow-[5px_5px_0px_#111111] transition-all duration-150
        hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#111111]
        ${className}
      `}
    >
      <div className="h-full rounded-[15px] border border-white/80 bg-black px-5 py-4 sm:px-6 sm:py-5 flex flex-col justify-between gap-4">
        {children}
      </div>
    </a>
  );
}

function WhiteRingGauge({ value, label, progress = 0.28, arcColor = MEDIUM_COLOR }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0.06, Math.min(1, progress));
  const strokeDashoffset = circumference * (1 - clamped);

  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90" aria-hidden="true">
        <circle cx="44" cy="44" r={radius} fill="none" stroke="#FFFFFF" strokeWidth="6" />
        <circle
          cx="44"
          cy="44"
          r={radius}
          fill="none"
          stroke={arcColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <span className="font-mono font-bold text-lg sm:text-xl" style={{ color: CYAN }}>
          {value}
        </span>
        {label && (
          <span className="font-mono text-[8px] uppercase tracking-wider text-white/60 mt-1">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

function ProgressBarRow({ label, rightText, pct, fillColor }) {
  const widthPct = Math.max(4, Math.min(100, pct));

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 font-mono text-xs font-semibold leading-none">
        <span className="truncate" style={{ color: CYAN }}>
          {label}
        </span>
        <span className="shrink-0" style={{ color: LIME }}>
          {rightText}
        </span>
      </div>
      <div className="h-[5px] w-full rounded-full bg-white overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${widthPct}%`, backgroundColor: fillColor }}
        />
      </div>
    </div>
  );
}

function CodeChefCard({ profile, data }) {
  const heatmap = useMemo(() => buildCodeChefHeatmap(data?.heatMap), [data?.heatMap]);
  const rating = data?.currentRating ?? null;
  const highest = data?.highestRating ?? null;
  const stars = data?.stars ?? null;
  const globalRank = data?.globalRank ?? null;
  const countryRank = data?.countryRank ?? null;

  const progress = rating && highest ? rating / Math.max(highest, 1) : 0.2;

  const rows = [
    {
      label: 'Current Rating',
      rightText: rating !== null ? String(rating) : '—',
      pct: rating ? Math.min(100, (rating / 2000) * 100) : 6,
      fillColor: EASY_COLOR,
    },
    {
      label: 'Highest Rating',
      rightText: highest !== null ? String(highest) : '—',
      pct: highest ? Math.min(100, (highest / 2000) * 100) : 6,
      fillColor: MEDIUM_COLOR,
    },
    {
      label: 'Country Rank',
      rightText: countryRank !== null ? `#${countryRank.toLocaleString()}` : '—',
      pct: countryRank ? Math.max(10, Math.min(100, 100 - countryRank / 3000)) : 6,
      fillColor: HARD_COLOR,
    },
  ];

  return (
    <TerminalCardShell href={profile.href} className="h-full">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <SiCodechef className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[#D4A574]" />
          <span
            className="font-mono font-bold text-base sm:text-lg tracking-tight truncate"
            style={{ color: CYAN }}
          >
            {profile.handle}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="font-mono font-bold text-xs sm:text-sm" style={{ color: LIME }}>
            {globalRank !== null ? `#${globalRank.toLocaleString()}` : stars || 'CodeChef'}
          </span>
          <FiExternalLink
            className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: LIME }}
          />
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-5 py-1">
        <WhiteRingGauge
          value={rating !== null ? String(rating) : 'CC'}
          label={stars || 'Rating'}
          progress={progress}
          arcColor={MEDIUM_COLOR}
        />

        <div className="flex-1 min-w-0 space-y-3">
          {rows.map((row) => (
            <ProgressBarRow key={row.label} {...row} />
          ))}
        </div>
      </div>

      <div className="border-t border-white/70" />

      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span style={{ color: CYAN }}>Heatmap (Last 26 Weeks)</span>
          <span className="text-[10px]" style={{ color: LIME }}>
            {stars || 'CodeChef'}
          </span>
        </div>

        <div className="grid grid-flow-col auto-cols-[minmax(6px,1fr)] gap-[2px]">
          {heatmap.cols.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-rows-7 gap-[2px]">
              {week.map((day) => (
                <span
                  key={day.key}
                  title={heatmap.hasData ? `${day.key}: ${day.count} submissions` : day.key}
                  className="w-full aspect-square rounded-[2px]"
                  style={{ backgroundColor: getHeatColor(day.count) }}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px]" style={{ color: CYAN }}>
          <span>{heatmap.startLabel}</span>
          <span>{heatmap.endLabel}</span>
        </div>
      </div>
    </TerminalCardShell>
  );
}

function HackerRankCard({ profile, data }) {
  const ranking = data?.profile?.ranking ?? null;
  const starRating = data?.profile?.starRating ?? null;
  const points = data?.contributions?.points ?? null;
  const questions = data?.contributions?.questionCount ?? null;
  const testcases = data?.contributions?.testcaseCount ?? null;
  const badges = Array.isArray(data?.badges) ? data.badges : [];
  const skillTags = Array.isArray(data?.profile?.skillTags) ? data.profile.skillTags : [];

  const starProgress = starRating ? Math.min(1, starRating / 6) : 0.25;

  const rows = [
    {
      label: 'Contribution Pts',
      rightText: points !== null ? String(points) : '—',
      pct: points ? Math.min(100, (points / 500) * 100) : 6,
      fillColor: EASY_COLOR,
    },
    {
      label: 'Questions',
      rightText: questions !== null ? String(questions) : '—',
      pct: questions ? Math.min(100, (questions / 50) * 100) : 6,
      fillColor: MEDIUM_COLOR,
    },
    {
      label: 'Testcases',
      rightText: testcases !== null ? String(testcases) : '—',
      pct: testcases ? Math.min(100, (testcases / 100) * 100) : 6,
      fillColor: HARD_COLOR,
    },
  ];

  return (
    <TerminalCardShell href={profile.href} className="h-full">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <SiHackerrank className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[#2EC866]" />
          <span
            className="font-mono font-bold text-base sm:text-lg tracking-tight truncate"
            style={{ color: CYAN }}
          >
            {profile.handle}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="font-mono font-bold text-xs sm:text-sm" style={{ color: LIME }}>
            {ranking !== null ? `#${ranking.toLocaleString()}` : 'HackerRank'}
          </span>
          <FiExternalLink
            className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: LIME }}
          />
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-5 py-1">
        <WhiteRingGauge
          value={starRating !== null ? `${starRating}★` : 'HR'}
          label={badges.length ? `${badges.length} badges` : 'Profile'}
          progress={starProgress}
          arcColor="#2EC866"
        />

        <div className="flex-1 min-w-0 space-y-3">
          {rows.map((row) => (
            <ProgressBarRow key={row.label} {...row} />
          ))}
        </div>
      </div>

      <div className="border-t border-white/70" />

      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span style={{ color: CYAN }}>
            {badges.length ? `Badges (${badges.length})` : 'Focus Tracks'}
          </span>
          <span className="text-[10px]" style={{ color: LIME }}>
            VIEW ↗
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(badges.length > 0
            ? badges.slice(0, 6).map((b) => b.displayName)
            : skillTags.length > 0
              ? skillTags.slice(0, 6)
              : profile.tracks
          ).map((label) => (
            <span
              key={label}
              className="font-mono text-[10px] px-2 py-0.5 rounded border border-white/25 bg-white/[0.06]"
              style={{ color: LIME }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </TerminalCardShell>
  );
}

export default function Coding() {
  const [ccData, setCcData] = useState(null);
  const [hrData, setHrData] = useState(null);
  const [ghStats, setGhStats] = useState(null);
  const [lcImgError, setLcImgError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://codechef-api.vercel.app/handle/lalithadityas', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.success) setCcData(data);
      })
      .catch(() => { });

    fetch('https://hackerrank-stats.tashif.codes/lalithadityas/profile', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.status === 'success') setHrData(data);
      })
      .catch(() => { });

    fetch('https://api.github.com/users/lalithadityas', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') setGhStats(data);
      })
      .catch(() => { });

    return () => controller.abort();
  }, []);

  const leetcodeProfile = codingData.profiles.find((p) => p.key === 'leetcode');
  const codechefProfile = codingData.profiles.find((p) => p.key === 'codechef');
  const hackerrankProfile = codingData.profiles.find((p) => p.key === 'hackerrank');
  const githubProfile = codingData.profiles.find((p) => p.key === 'github');

  return (
    <HighlightBar
      {...codingSection}
      indexNumber="03"
      previewTags={['400+ DSA Solved', 'LeetCode', 'CodeChef', 'HackerRank']}
      delay={0.08}
      spacingClass="py-2.5 sm:py-3"
    >
      {() => (
        <div className="space-y-4 sm:space-y-5">
          {/* LeetCode — Live chartreuse heatmap card via leetcard.jacoblin.cool */}
          {leetcodeProfile && (
            <a
              href={leetcodeProfile.href}
              target="_blank"
              rel="noreferrer"
              className="
                group block w-full max-w-[600px] mx-auto rounded-[20px] bg-[#111111] p-[4px] border-[3.5px] border-[#111111] overflow-hidden no-underline
                shadow-[6px_6px_0px_#111111] transition-all duration-150
                hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#111111]
              "
            >
              {lcImgError ? (
                <div className="rounded-[14px] border border-white/80 bg-black px-6 py-8 flex items-center justify-between gap-4 font-mono">
                  <div className="space-y-1">
                    <div className="text-base font-bold" style={{ color: CYAN }}>
                      LeetCode · {leetcodeProfile.handle}
                    </div>
                    <div className="text-xs text-white/70">
                      Live stats card unavailable right now — view profile directly.
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold shrink-0" style={{ color: LIME }}>
                    <span>VIEW</span>
                    <FiExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              ) : (
                <img
                  src={`https://leetcard.jacoblin.cool/${leetcodeProfile.handle}?theme=chartreuse&font=Share%20Tech%20Mono&ext=heatmap`}
                  alt={`${leetcodeProfile.handle} LeetCode Stats`}
                  className="w-full h-auto block rounded-[14px]"
                  loading="lazy"
                  onError={() => setLcImgError(true)}
                />
              )}
            </a>
          )}

          {/* CodeChef & HackerRank — Matching retro terminal cards with live data */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            {codechefProfile && (
              <CodeChefCard profile={codechefProfile} data={ccData} />
            )}
            {hackerrankProfile && (
              <HackerRankCard profile={hackerrankProfile} data={hrData} />
            )}
          </div>

          {/* GitHub — Compact matching terminal strip */}
          {githubProfile && (
            <a
              href={githubProfile.href}
              target="_blank"
              rel="noreferrer"
              className="
                group flex flex-wrap items-center justify-between gap-3 rounded-[16px]
                border-[3.5px] border-[#111111] bg-[#111111] px-5 py-3.5 no-underline
                shadow-[5px_5px_0px_#FFD60A] transition-all duration-150
                hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#FF5D8F]
              "
            >
              <div className="flex items-center gap-2.5 min-w-0 font-mono text-xs sm:text-sm">
                <FaGithub className="w-5 h-5 text-white shrink-0" />
                <span className="font-bold truncate" style={{ color: CYAN }}>
                  {githubProfile.handle}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-white/50 text-xs">
                  <FiGitBranch className="w-3.5 h-3.5" />
                  {ghStats ? `${ghStats.public_repos} repos · ${ghStats.followers} followers` : githubProfile.displayUrl}
                </span>
              </div>

              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold shrink-0"
                style={{ color: LIME }}
              >
                <span>GITHUB ↗</span>
              </span>
            </a>
          )}
        </div>
      )}
    </HighlightBar>
  );
}

