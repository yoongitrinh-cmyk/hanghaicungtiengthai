/* Thu âm một câu: mở micro, đo độ to, tự dừng khi người nói im lặng, trả về mẫu 16 kHz.
   Micro chỉ mở trong lúc thu và được tắt ngay sau đó. */
const NoiThu = (() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  let live = null;
  const usable = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder && AC && window.OfflineAudioContext);
  const openMic = () => navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: true, autoGainControl: true, channelCount: 1}});
  /* thử quyền micro: 'ok' | 'chan' (bị chặn) | 'khong' (không có micro) | 'loi' */
  const why = e => /NotAllowed|Security|Permission/i.test(e?.name) ? 'chan' : /NotFound|Overconstrained|Devices/i.test(e?.name) ? 'khong' : 'loi';
  const test = async () => { if (!usable()) return 'loi'; try { (await openMic()).getTracks().forEach(t => t.stop()); return 'ok'; } catch (e) { return why(e); } };
  const to16k = async blob => { const ac = new AC(); try { const raw = await blob.arrayBuffer(), a = await new Promise((ok, no) => { const p = ac.decodeAudioData(raw, ok, no); p?.then?.(ok, no); });
      const n = Math.max(1, Math.ceil(a.duration * 16000)), off = new OfflineAudioContext(1, n, 16000), s = off.createBufferSource(); s.buffer = a; s.connect(off.destination); s.start(); return (await off.startRendering()).getChannelData(0); } finally { ac.close?.().catch(() => {}); } };
  /* opt: {max: giây tối đa, quiet: giây im lặng thì dừng, onReady(), onLevel(0..1), onVoice()} -> {blob, pcm, voiced} ; hỏng thì ném {why} */
  const record = async opt => { if (live) live.stop(); let stream; try { stream = await openMic(); } catch (e) { throw {why: why(e)}; }
    const ac = new AC(); try { await ac.resume(); } catch {}
    const an = ac.createAnalyser(); an.fftSize = 1024; ac.createMediaStreamSource(stream).connect(an); const buf = new Uint8Array(an.fftSize), parts = [];
    const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported?.(t)), mr = new MediaRecorder(stream, {...(type ? {mimeType: type} : {}), audioBitsPerSecond: 96000});
    mr.ondataavailable = e => e.data.size && parts.push(e.data);
    const done = new Promise(r => mr.onstop = r); let stopped = false, dropped = false, voiced = false;
    const me = live = {stop: () => { if (!stopped) { stopped = true; try { mr.stop(); } catch {} } }, drop: () => { dropped = true; me.stop(); }};
    mr.start(); opt.onReady?.(); const t0 = performance.now(); let floor = null, last = 0, run = 0; const first = [];
    const iv = setInterval(() => { an.getByteTimeDomainData(buf); let q = 0; for (const v of buf) q += ((v - 128) / 128) ** 2; const db = 10 * Math.log10(q / buf.length + 1e-7), t = (performance.now() - t0) / 1000; opt.onLevel?.(Math.max(0, Math.min(1, (db + 52) / 40)));
      if (t < .25) first.push(db); else { floor ??= Math.min(-38, first.sort((a, b) => a - b)[first.length >> 1] ?? -60); floor = Math.min(floor + .02, Math.max(-70, db < floor ? db : floor)); if (db > Math.max(floor + 11, -50)) { if (++run >= 2) { if (!voiced) { voiced = true; opt.onVoice?.(); } last = t; } } else run = 0; }
      if (voiced && t - last > opt.quiet || t > opt.max || !voiced && t > 6) me.stop(); }, 40);
    stream.getAudioTracks()[0]?.addEventListener('ended', me.stop);
    try { await done; } finally { clearInterval(iv); stream.getTracks().forEach(t => t.stop()); ac.close().catch(() => {}); if (live === me) live = null; }
    if (dropped) throw {why: 'bo'}; const blob = new Blob(parts, {type: mr.mimeType || type || 'audio/webm'}); let pcm; try { pcm = await to16k(blob); } catch { throw {why: 'giai'}; } return {blob, pcm, voiced}; };
  return {usable, test, record, stop: () => live?.stop(), drop: () => live?.drop(), recording: () => !!live};
})();
