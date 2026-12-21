<script lang="ts">
    import { onMount } from 'svelte'

    let {
        waveColor = 'var(--nim-peach)',
    }: {
        waveColor?: string
    } = $props()

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    type Pt = { x: number; y: number }
    type Seg = { p0: Pt; c1: Pt; c2: Pt; p3: Pt }

    function makeRand(seed: number): () => number {
        let s = Math.abs(seed) || 1
        return () => {
            s = (s * 16807 + 0) % 2147483647
            return (s - 1) / 2147483646
        }
    }

    const clampedHeight = 30
    const svgHeight = clampedHeight * 2

    function lerp(a: Pt, b: Pt, t: number): Pt {
        return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
    }

    function splitLeft(p0: Pt, c1: Pt, c2: Pt, p3: Pt, t: number) {
        const a = lerp(p0, c1, t)
        const b = lerp(c1, c2, t)
        const c = lerp(c2, p3, t)
        const d = lerp(a, b, t)
        const e = lerp(b, c, t)
        const f = lerp(d, e, t)
        return { p0, c1: a, c2: d, p3: f }
    }

    function splitRight(p0: Pt, c1: Pt, c2: Pt, p3: Pt, t: number) {
        const a = lerp(p0, c1, t)
        const b = lerp(c1, c2, t)
        const c = lerp(c2, p3, t)
        const d = lerp(a, b, t)
        const e = lerp(b, c, t)
        const f = lerp(d, e, t)
        return { p0: f, c1: e, c2: c, p3 }
    }

    function evalBezier(p0: Pt, c1: Pt, c2: Pt, p3: Pt, t: number): Pt {
        const u = 1 - t
        return {
            x: u * u * u * p0.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * p3.x,
            y: u * u * u * p0.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * p3.y,
        }
    }

    const fmt = (n: number) => n.toFixed(2)
    const cubicStr = (s: Seg) =>
        ` C ${fmt(s.c1.x)} ${fmt(s.c1.y)} ${fmt(s.c2.x)} ${fmt(s.c2.y)} ${fmt(s.p3.x)} ${fmt(s.p3.y)}`

    const MIN_T = 0.08
    const MAX_T = 0.92

    const N_ASPECT = 4226 / 3336
    const N_HEIGHT_RATIO = 0.2

    let waveSegments: Seg[] = []
    let wavePoints: Pt[] = []
    let logoGlobalT = $state(0)
    let skewDeg = $state(0)
    let wrapWidth = $state(1000)
    let animId = 0
    let ready = false
    let resizing = false
    let resizeTimer = 0
    let lastFleeTime = 0

    function globalToPoint(gt: number): Pt {
        const t = Math.max(0, Math.min(1, gt))
        const n = waveSegments.length
        if (!n) return { x: 0, y: 0 }
        const scaled = t * n
        const idx = Math.min(Math.floor(scaled), n - 1)
        const seg = waveSegments[idx]
        return evalBezier(seg.p0, seg.c1, seg.c2, seg.p3, scaled - idx)
    }

    function initWave() {
        const rand = makeRand(Date.now())
        const width = 1000
        const height = svgHeight
        const numPoints = 5
        const cy = height / 2
        const step = width / (numPoints - 1)

        const pts: Pt[] = []
        for (let i = 0; i < numPoints; i++) {
            const sign = i % 2 === 0 ? 1 : -1
            const amplitude = 0.5 + rand() * 0.5
            pts.push({
                x: i * step,
                y: Math.max(0, Math.min(height, cy + sign * amplitude * clampedHeight)),
            })
        }

        const segs: Seg[] = []
        for (let i = 0; i < pts.length - 1; i++) {
            const prev = pts[Math.max(i - 1, 0)]
            const curr = pts[i]
            const next = pts[i + 1]
            const next2 = pts[Math.min(i + 2, pts.length - 1)]
            segs.push({
                p0: curr,
                c1: {
                    x: curr.x + (next.x - prev.x) / 4,
                    y: Math.max(0, Math.min(height, curr.y + (next.y - prev.y) / 4)),
                },
                c2: {
                    x: next.x - (next2.x - curr.x) / 4,
                    y: Math.max(0, Math.min(height, next.y - (next2.y - curr.y) / 4)),
                },
                p3: next,
            })
        }

        waveSegments = segs
        wavePoints = pts

        const logoX = width * (0.15 + rand() * 0.7)
        const segIdx = Math.min(Math.floor(logoX / step), segs.length - 1)
        const localT = (logoX - segs[segIdx].p0.x) / (segs[segIdx].p3.x - segs[segIdx].p0.x)
        logoGlobalT = Math.max(MIN_T, Math.min(MAX_T, (segIdx + localT) / segs.length))
    }

    initWave()

    function recalcWave() {
        resizing = true
        clearTimeout(resizeTimer)
        resizeTimer = setTimeout(() => { resizing = false }, 300) as unknown as number
        cancelAnimationFrame(animId)
        skewDeg = 0
        initWave()
    }

    function xToSegT(targetX: number, segs: Seg[], n: number) {
        const segStep = 1000 / n
        const idx = Math.min(Math.max(0, Math.floor(targetX / segStep)), n - 1)
        const seg = segs[idx]
        const range = seg.p3.x - seg.p0.x
        let t = range > 0 ? (targetX - seg.p0.x) / range : 0.5
        t = Math.max(0.01, Math.min(0.99, t))

        for (let i = 0; i < 4; i++) {
            const pt = evalBezier(seg.p0, seg.c1, seg.c2, seg.p3, t)
            const err = targetX - pt.x
            if (Math.abs(err) < 0.5) break
            const u = 1 - t
            const dxdt = 3 * u * u * (seg.c1.x - seg.p0.x) + 6 * u * t * (seg.c2.x - seg.c1.x) + 3 * t * t * (seg.p3.x - seg.c2.x)
            if (Math.abs(dxdt) < 0.001) break
            t = Math.max(0.01, Math.min(0.99, t + err / dxdt))
        }

        return { idx, seg, lt: t }
    }

    const waveData = $derived.by(() => {
        if (!waveSegments.length || !wavePoints.length) return null
        const segs = waveSegments
        const pts = wavePoints
        const n = segs.length

        const clamped = Math.max(0, Math.min(1, logoGlobalT))
        const scaled = clamped * n
        const segIdx = Math.min(Math.floor(scaled), n - 1)
        const localT = scaled - segIdx
        const seg = segs[segIdx]
        const logoPoint = evalBezier(seg.p0, seg.c1, seg.c2, seg.p3, localT)

        const nScreenWidth = svgHeight * N_HEIGHT_RATIO * N_ASPECT
        const padding = 8
        const gapHalf = (nScreenWidth / 2 + padding) * 1000 / wrapWidth

        const left = xToSegT(Math.max(1, logoPoint.x - gapHalf), segs, n)
        const right = xToSegT(Math.min(999, logoPoint.x + gapHalf), segs, n)

        const trimmed1 = splitLeft(left.seg.p0, left.seg.c1, left.seg.c2, left.seg.p3, left.lt)
        let d1 = `M ${fmt(pts[0].x)} ${fmt(pts[0].y)}`
        for (let i = 0; i < left.idx; i++) d1 += cubicStr(segs[i])
        d1 += cubicStr(trimmed1)

        const trimmed2 = splitRight(right.seg.p0, right.seg.c1, right.seg.c2, right.seg.p3, right.lt)
        let d2 = `M ${fmt(trimmed2.p0.x)} ${fmt(trimmed2.p0.y)}`
        d2 += cubicStr(trimmed2)
        for (let i = right.idx + 1; i < n; i++) d2 += cubicStr(segs[i])

        return {
            path1: d1,
            path2: d2,
            logoLeft: (logoPoint.x / 1000) * 100,
            logoTop: (logoPoint.y / svgHeight) * 100,
        }
    })

    function handleMouseMove(e: MouseEvent) {
        if (!ready || resizing || reducedMotion.matches) return
        if (Date.now() - lastFleeTime < 150) return

        const wrap = e.currentTarget as HTMLElement
        const rect = wrap.getBoundingClientRect()

        const logoPoint = globalToPoint(logoGlobalT)
        const logoScreenX = rect.left + (logoPoint.x / 1000) * rect.width
        const logoScreenY = rect.top + (logoPoint.y / svgHeight) * rect.height

        const dx = e.clientX - logoScreenX
        const dy = e.clientY - logoScreenY
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < 50) {
            lastFleeTime = Date.now()
            const dir = e.clientX > logoScreenX ? -1 : 1
            flee(dir)
        }
    }

    function flee(dir: number) {
        cancelAnimationFrame(animId)

        let targetT = logoGlobalT + dir * 0.08
        if (targetT > MAX_T || targetT < MIN_T) {
            dir = -dir
            targetT = logoGlobalT + dir * 0.08
        }
        targetT = Math.max(MIN_T, Math.min(MAX_T, targetT))

        let vel = 0
        const stiffness = 0.035
        const damping = 0.1

        function animate() {
            const diff = targetT - logoGlobalT
            vel = (vel + stiffness * diff) * (1 - damping)
            logoGlobalT = Math.max(MIN_T - 0.02, Math.min(MAX_T + 0.02, logoGlobalT + vel))

            skewDeg = vel * 2000

            if (Math.abs(vel) > 0.00003 || Math.abs(diff) > 0.0005) {
                animId = requestAnimationFrame(animate)
            } else {
                logoGlobalT = targetT
                skewDeg = 0
            }
        }

        animId = requestAnimationFrame(animate)
    }

    onMount(() => {
        setTimeout(() => { ready = true }, 300)
        return () => {
            cancelAnimationFrame(animId)
            clearTimeout(resizeTimer)
        }
    })
</script>

<svelte:window onresize={recalcWave}/>

{#if waveData}
    <div class="wave-divider">
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div class="wave-wrap" bind:clientWidth={wrapWidth} onmousemove={handleMouseMove}>
            <svg class="wave-svg" style="height: {svgHeight}px" viewBox="0 0 1000 {svgHeight}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d={waveData.path1} fill="none" stroke={waveColor} stroke-width="2" vector-effect="non-scaling-stroke"/>
                <path d={waveData.path2} fill="none" stroke={waveColor} stroke-width="2" vector-effect="non-scaling-stroke"/>
            </svg>
            <svg
                class="n-logo"
                style="left: {waveData.logoLeft}%; top: {waveData.logoTop}%; color: {waveColor}; transform: translate(-50%, -50%) skewX({skewDeg}deg)"
                viewBox="0 0 4226 3336"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path stroke="currentColor" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
                <path fill="currentColor" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
                <path stroke="currentColor" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
                <circle cx="479.5" cy="2856.5" r="479.5" fill="currentColor"/>
            </svg>
        </div>
    </div>
{/if}

<style>
    .wave-divider {
        width: 100%;
        margin-block: 2rem;
        padding: 1em 0;
    }

    .wave-wrap {
        position: relative;
    }

    .wave-svg {
        display: block;
        width: 100%;
    }

    .n-logo {
        position: absolute;
        height: 20%;
        width: auto;
        pointer-events: none;
    }
</style>
