import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const chartData: Record<string, { data: number[]; color: string }> = {
  wins:    { data: [5,8,6,11,9,14,10,13,12,16,11,18], color: '#2E7D32' },
  members: { data: [40,55,48,72,65,90,80,95,85,110,100,125], color: '#1565C0' },
  matches: { data: [8,12,10,15,13,18,16,20,17,22,19,24], color: '#F9A826' },
}
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function useCounter(target: number, delay = 300) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const timeout = setTimeout(() => {
      const step = target / (1600 / 16)
      let current = 0
      const timer = setInterval(() => {
        current += step
        if (current >= target) { current = target; clearInterval(timer) }
        setValue(Math.floor(current))
      }, 16)
      return () => clearInterval(timer)
    }, delay)
    return () => clearTimeout(timeout)
  }, [target, delay])
  return value
}

function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('overview')
  const [chartKey, setChartKey] = useState<keyof typeof chartData>('wins')
  const [memberName, setMemberName] = useState('')
  const [memberEmail, setMemberEmail] = useState('')
  const [memberSport, setMemberSport] = useState('')
  const [memberType, setMemberType] = useState('Basic')
  const [formSuccess, setFormSuccess] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const totalMembers = useCounter(1248)
  const activePlayers = useCounter(342)
  const upcomingMatches = useCounter(8)
  const registeredTeams = useCounter(24)

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  useEffect(() => { drawChart(chartKey) }, [chartKey])

  function drawChart(key: keyof typeof chartData) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const data = chartData[key].data
    const color = chartData[key].color
    const W = canvas.offsetWidth; const H = canvas.height
    canvas.width = W
    const padL=48,padR=20,padT=20,padB=40
    const chartW=W-padL-padR, chartH=H-padT-padB
    const max = Math.max(...data)*1.2
    const barW = chartW/data.length*0.6
    const gap  = chartW/data.length
    let progress = 0
    function render() {
      ctx!.clearRect(0,0,W,H)
      for (let i=0;i<=4;i++) {
        const y = padT+chartH-(i/4)*chartH
        ctx!.strokeStyle='#f0f2f5'; ctx!.lineWidth=1
        ctx!.beginPath(); ctx!.moveTo(padL,y); ctx!.lineTo(W-padR,y); ctx!.stroke()
        ctx!.fillStyle='#aaa'; ctx!.font='11px Inter,sans-serif'; ctx!.textAlign='right'
        ctx!.fillText(String(Math.round(max*i/4)),padL-6,y+4)
      }
      data.forEach((val,i) => {
        const x = padL+i*gap+(gap-barW)/2
        const barH = (val/max)*chartH*Math.min(progress,1)
        const y = padT+chartH-barH
        const grad = ctx!.createLinearGradient(0,y,0,padT+chartH)
        grad.addColorStop(0,color); grad.addColorStop(1,color+'55')
        ctx!.fillStyle=grad
        ctx!.beginPath()
        ctx!.rect(x,y,barW,barH)
        ctx!.fill()
        ctx!.fillStyle='#888'; ctx!.font='11px Inter,sans-serif'; ctx!.textAlign='center'
        ctx!.fillText(months[i],padL+i*gap+gap/2,H-8)
      })
      progress+=0.06
      if(progress<1) requestAnimationFrame(render)
    }
    render()
  }

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault()
    if (!memberSport) { alert('Please select a sport.'); return }
    setFormSuccess(`✅ ${memberName} added as ${memberSport} member!`)
    setMemberName(''); setMemberEmail(''); setMemberSport(''); setMemberType('Basic')
    setTimeout(() => setFormSuccess(''), 3000)
  }

  const sidebarLinks = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'members',  icon: '👥', label: 'Members' },
    { id: 'teams',    icon: '⚽', label: 'Teams' },
    { id: 'schedule', icon: '📅', label: 'Schedule' },
    { id: 'equipment',icon: '🏋️', label: 'Equipment' },
    { id: 'reports',  icon: '📈', label: 'Reports' },
  ]

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#f0f2f5', fontFamily:'Inter,sans-serif' }}>
      {/* SIDEBAR */}
      <aside className="dash-sidebar" id="dashSidebar"
        style={{ transform: mobileSidebarOpen ? 'translateX(0)' : undefined,
                 width: sidebarCollapsed ? '64px' : undefined }}>
        <div className="sidebar-logo">
          <span className="sidebar-logo-icon">⚽</span>
          {!sidebarCollapsed && <span className="sidebar-logo-text">Sports Club</span>}
        </div>
        <nav className="sidebar-nav">
          {sidebarLinks.map(link => (
            <a key={link.id} href={`#${link.id}`}
              className={`sidebar-link${activeLink === link.id ? ' active' : ''}`}
              onClick={() => setActiveLink(link.id)}>
              <span className="s-icon">{link.icon}</span>
              {!sidebarCollapsed && <span>{link.label}</span>}
            </a>
          ))}
        </nav>
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link">
            <span className="s-icon">🏠</span>
            {!sidebarCollapsed && <span>Back to Site</span>}
          </Link>
          <Link to="/login" className="sidebar-link sidebar-logout">
            <span className="s-icon">🚪</span>
            {!sidebarCollapsed && <span>Logout</span>}
          </Link>
        </div>
      </aside>

      {/* MAIN */}
      <div className="dash-main" style={{ marginLeft: sidebarCollapsed ? '64px' : '240px' }}>
        {/* TOPBAR */}
        <header className="dash-topbar">
          <div className="topbar-left">
            <button className="sidebar-toggle" onClick={() => {
              if (window.innerWidth <= 768) setMobileSidebarOpen(p => !p)
              else setSidebarCollapsed(p => !p)
            }}>☰</button>
            <div className="topbar-search">
              <span>🔍</span>
              <input type="text" placeholder="Search members, teams, matches…" />
            </div>
          </div>
          <div className="topbar-right">
            <button className="topbar-icon-btn" title="Notifications">
              🔔 <span className="notif-dot"></span>
            </button>
            <button className="topbar-icon-btn" title="Messages">📨</button>
            <div className="topbar-avatar">
              <div className="avatar-circle">AD</div>
              <div className="avatar-info">
                <span className="avatar-name">Admin</span>
                <span className="avatar-role">Club Manager</span>
              </div>
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <main className="dash-content">
          {/* PAGE TITLE */}
          <div className="dash-page-title">
            <div>
              <h1>Sports Club Dashboard</h1>
              <p>Welcome back, Admin! Here's what's happening today.</p>
            </div>
            <div className="dash-date">{today}</div>
          </div>

          {/* STAT CARDS */}
          <section className="stat-cards" id="overview">
            <div className="stat-card stat-card--green">
              <div className="stat-card-icon">👥</div>
              <div className="stat-card-body">
                <span className="stat-card-label">Total Members</span>
                <span className="stat-card-value">{totalMembers.toLocaleString()}</span>
                <span className="stat-card-change positive">↑ +24 this month</span>
              </div>
            </div>
            <div className="stat-card stat-card--blue">
              <div className="stat-card-icon">🏃</div>
              <div className="stat-card-body">
                <span className="stat-card-label">Active Players</span>
                <span className="stat-card-value">{activePlayers.toLocaleString()}</span>
                <span className="stat-card-change positive">↑ +12 this week</span>
              </div>
            </div>
            <div className="stat-card stat-card--orange">
              <div className="stat-card-icon">📅</div>
              <div className="stat-card-body">
                <span className="stat-card-label">Upcoming Matches</span>
                <span className="stat-card-value">{upcomingMatches}</span>
                <span className="stat-card-change neutral">Next: Sat 17 May</span>
              </div>
            </div>
            <div className="stat-card stat-card--red">
              <div className="stat-card-icon">🏆</div>
              <div className="stat-card-body">
                <span className="stat-card-label">Registered Teams</span>
                <span className="stat-card-value">{registeredTeams}</span>
                <span className="stat-card-change positive">↑ +2 new teams</span>
              </div>
            </div>
          </section>

          {/* CHART + ACTIVITY */}
          <section className="dash-row">
            <div className="dash-card dash-card--wide">
              <div className="dash-card-header">
                <h3>📊 Sports Statistics — Monthly</h3>
                <div className="chart-tabs">
                  {(['wins','members','matches'] as const).map(k => (
                    <button key={k}
                      className={`chart-tab${chartKey === k ? ' active' : ''}`}
                      onClick={() => setChartKey(k)}>
                      {k.charAt(0).toUpperCase()+k.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <canvas ref={canvasRef} id="sportsChart" height={260} style={{ width:'100%' }} />
            </div>

            <div className="dash-card" id="members">
              <div className="dash-card-header">
                <h3>⚡ Match Activity Log</h3>
                <span className="badge-pill badge-green">Live</span>
              </div>
              <div className="table-container">
                <table>
                  <thead><tr><th>Match</th><th>Sport</th><th>Date</th><th>Result</th></tr></thead>
                  <tbody>
                    <tr><td>City FC vs Eagles</td><td>⚽ Football</td><td>May 10</td><td><span className="result-badge win">Win</span></td></tr>
                    <tr><td>Tigers vs Lions</td><td>🏏 Cricket</td><td>May 9</td><td><span className="result-badge loss">Loss</span></td></tr>
                    <tr><td>Hawks vs Storm</td><td>🏀 Basketball</td><td>May 8</td><td><span className="result-badge win">Win</span></td></tr>
                    <tr><td>Ace vs Volley</td><td>🎾 Tennis</td><td>May 7</td><td><span className="result-badge draw">Draw</span></td></tr>
                    <tr><td>Sharks vs Wave</td><td>🏊 Swimming</td><td>May 6</td><td><span className="result-badge win">Win</span></td></tr>
                    <tr><td>Blazers vs Force</td><td>⚽ Football</td><td>May 5</td><td><span className="result-badge loss">Loss</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* TRAINING SCHEDULE + EQUIPMENT */}
          <section className="dash-row" id="schedule">
            <div className="dash-card dash-card--wide">
              <div className="dash-card-header">
                <h3>📅 Training Schedule — This Week</h3>
                <button className="btn-dash-sm" onClick={() => alert('📅 Training session scheduling feature coming soon!')}>+ Add Session</button>
              </div>
              <div className="table-container">
                <table>
                  <thead><tr><th>Time</th><th>Monday</th><th>Wednesday</th><th>Friday</th><th>Saturday</th></tr></thead>
                  <tbody>
                    <tr>
                      <td><strong>06:00 – 08:00</strong></td>
                      <td><span className="session-badge s-football">⚽ Football</span></td>
                      <td><span className="session-badge s-gym">🏋️ Gym</span></td>
                      <td><span className="session-badge s-football">⚽ Football</span></td>
                      <td><span className="session-badge s-cricket">🏏 Cricket</span></td>
                    </tr>
                    <tr>
                      <td><strong>09:00 – 11:00</strong></td>
                      <td><span className="session-badge s-tennis">🎾 Tennis</span></td>
                      <td><span className="session-badge s-swim">🏊 Swimming</span></td>
                      <td><span className="session-badge s-tennis">🎾 Tennis</span></td>
                      <td><span className="session-badge s-basket">🏀 Basketball</span></td>
                    </tr>
                    <tr>
                      <td><strong>15:00 – 17:00</strong></td>
                      <td><span className="session-badge s-basket">🏀 Basketball</span></td>
                      <td><span className="session-badge s-football">⚽ Football</span></td>
                      <td><span className="session-badge s-gym">🏋️ Gym</span></td>
                      <td><span className="session-badge s-tennis">🎾 Tennis</span></td>
                    </tr>
                    <tr>
                      <td><strong>18:00 – 20:00</strong></td>
                      <td><span className="session-badge s-swim">🏊 Swimming</span></td>
                      <td><span className="session-badge s-cricket">🏏 Cricket</span></td>
                      <td><span className="session-badge s-swim">🏊 Swimming</span></td>
                      <td><span className="session-badge s-gym">🏋️ Gym</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="dash-card" id="equipment">
              <div className="dash-card-header">
                <h3>🏋️ Equipment Overview</h3>
                <Link to="/services" className="btn-dash-sm">View Shop</Link>
              </div>
              <div className="equipment-list">
                {[
                  { icon:'⚽', name:'Footballs', qty:'38 / 50 units', pct:'76%', w:'76%', color:'#2E7D32' },
                  { icon:'🎾', name:'Tennis Balls', qty:'120 / 200 units', pct:'60%', w:'60%', color:'#F9A826' },
                  { icon:'🏏', name:'Cricket Bats', qty:'12 / 30 units', pct:'40%', w:'40%', color:'#C62828' },
                  { icon:'🏀', name:'Basketballs', qty:'18 / 20 units', pct:'90%', w:'90%', color:'#1565C0' },
                  { icon:'🏋️', name:'Gym Equipment', qty:'45 / 60 units', pct:'75%', w:'75%', color:'#2E7D32' },
                ].map((item, i) => (
                  <div className="equip-item" key={i}>
                    <div className="equip-info">
                      <span className="equip-icon">{item.icon}</span>
                      <div>
                        <span className="equip-name">{item.name}</span>
                        <span className="equip-qty">{item.qty}</span>
                      </div>
                    </div>
                    <div className="equip-bar-wrap">
                      <div className="equip-bar">
                        <div className="equip-fill" style={{ width: item.w, background: item.color }} />
                      </div>
                      <span className="equip-pct">{item.pct}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ADD MEMBER + TEAMS */}
          <section className="dash-row" id="teams">
            <div className="dash-card">
              <div className="dash-card-header">
                <h3>➕ Quick Add Member</h3>
              </div>
              <form className="dash-form" onSubmit={handleAddMember}>
                <div className="dash-form-row">
                  <div className="dash-form-group">
                    <label>Full Name</label>
                    <input type="text" id="memberName" placeholder="e.g. John Smith" value={memberName} onChange={e => setMemberName(e.target.value)} required />
                  </div>
                  <div className="dash-form-group">
                    <label>Sport</label>
                    <select id="memberSport" value={memberSport} onChange={e => setMemberSport(e.target.value)}>
                      <option value="">Select Sport</option>
                      <option>⚽ Football</option>
                      <option>🎾 Tennis</option>
                      <option>🏊 Swimming</option>
                      <option>🏏 Cricket</option>
                      <option>🏀 Basketball</option>
                      <option>🏋️ Gym</option>
                    </select>
                  </div>
                </div>
                <div className="dash-form-row">
                  <div className="dash-form-group">
                    <label>Email</label>
                    <input type="email" id="memberEmail" placeholder="email@example.com" value={memberEmail} onChange={e => setMemberEmail(e.target.value)} required />
                  </div>
                  <div className="dash-form-group">
                    <label>Membership</label>
                    <select id="memberType" value={memberType} onChange={e => setMemberType(e.target.value)}>
                      <option>Basic</option>
                      <option>Premium</option>
                      <option>Elite</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn-dash-primary">Add Member</button>
                {formSuccess && <p className="form-success">{formSuccess}</p>}
              </form>
            </div>

            <div className="dash-card dash-card--wide" id="reports">
              <div className="dash-card-header">
                <h3>🏆 Registered Teams</h3>
                <span className="badge-pill badge-blue">24 Total</span>
              </div>
              <div className="table-container">
                <table>
                  <thead><tr><th>Team</th><th>Sport</th><th>Players</th><th>Wins</th><th>Status</th></tr></thead>
                  <tbody>
                    <tr><td><strong>City Eagles FC</strong></td><td>⚽ Football</td><td>18</td><td>12</td><td><span className="status-badge status-active">Active</span></td></tr>
                    <tr><td><strong>Thunder Strikers</strong></td><td>🏏 Cricket</td><td>15</td><td>8</td><td><span className="status-badge status-active">Active</span></td></tr>
                    <tr><td><strong>Ace Smashers</strong></td><td>🎾 Tennis</td><td>8</td><td>15</td><td><span className="status-badge status-active">Active</span></td></tr>
                    <tr><td><strong>Aqua Sharks</strong></td><td>🏊 Swimming</td><td>12</td><td>20</td><td><span className="status-badge status-active">Active</span></td></tr>
                    <tr><td><strong>Hoops Kings</strong></td><td>🏀 Basketball</td><td>10</td><td>6</td><td><span className="status-badge status-inactive">Inactive</span></td></tr>
                    <tr><td><strong>Iron Warriors</strong></td><td>🥊 Boxing</td><td>6</td><td>9</td><td><span className="status-badge status-active">Active</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
