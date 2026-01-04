import "./accountOverview.css";

const AccountOverview = () => {
  return (
    <div className="account-card">
      {/* HEADER */}
      <div className="account-header">
        <div>
          <h3>Account Overview</h3>
          <div className="grade-row">
            <span className="g green">A</span>
            <span className="g yellow">B</span>
            <span className="g orange">C</span>
            <span className="g red">D</span>
            <span className="g dark">F</span>
          </div>
        </div>

        <div className="header-actions">
          <button className="icon-btn">⚲</button>
          <button className="icon-btn">⋮</button>
        </div>
      </div>

      {/* BODY */}
      <div className="account-body">
        {/* LEFT – GAUGE */}
        <div className="gauge-wrapper">
          <svg viewBox="0 0 520 300" className="gauge-svg">
            {/* Outer dashed guide */}
            <path
              d="M 60 240 A 200 200 0 0 1 460 240"
              className="arc dashed"
            />

            {/* Software & Applications */}
            <path
              d="M 95 240 A 170 170 0 0 1 180 150"
              className="arc software"
            />

            {/* Networking & Security */}
            <path
              d="M 180 150 A 170 170 0 0 1 300 105"
              className="arc network"
            />

            {/* Users & Access */}
            <path
              d="M 300 105 A 170 170 0 0 1 365 155"
              className="arc users"
            />

            {/* Other / General */}
            <path
              d="M 365 155 A 170 170 0 0 1 425 240"
              className="arc other"
            />

            {/* Inner score ring */}
            <path
              d="M 195 240 A 95 95 0 0 1 325 240"
              className="arc score-ring"
            />
          </svg>

          {/* Center Score */}
          <div className="center-score">
            <div className="grade">C</div>
            <div className="score">550</div>
          </div>

          {/* Labels */}
          <div className="g-label software-label">
            <b>528</b>
            <br />
            Software & Applications
          </div>

          <div className="g-label network-label">
            <b>998</b>
            <br />
            Networking & Security
          </div>

          <div className="g-label users-label">
            <b>198</b>
            <br />
            Users and Access
          </div>

          <div className="g-label other-label">
            <b>759</b>
            <br />
            Other / General
          </div>

          {/* Scale */}
          <div className="scale">
            <span>1000</span>
            <span>800</span>
            <span>600</span>
            <span>400</span>
            <span>200</span>
            <span>A</span>
            <span>B</span>
            <span>C</span>
            <span>D</span>
            <span>F</span>
          </div>
        </div>

        {/* MIDDLE – STATS */}
        <div className="stats-panel">
          <div className="stat-box">
            <span className="label">Assets</span>
            <span className="value blue">2134</span>
          </div>

          <div className="stat-box">
            <div className="row">
              <span className="label">Exposure</span>
              <span className="value blue">11325</span>
            </div>

            <div className="dotted-divider"></div>

            <div className="split">
              <div className="mini-box">
                <span className="label">Assigned</span>
                <span className="value blue">138</span>
              </div>
              <div className="mini-box">
                <span className="label">Unassigned</span>
                <span className="value blue">54</span>
              </div>
            </div>
          </div>

          <div className="stat-box">
            <span className="label">Routed to</span>

            <div className="routed-row">
              <div className="routed-item">👤 <b>421</b></div>
              <div className="divider-vertical"></div>
              <div className="routed-item">👥 <b>34</b></div>
              <div className="divider-vertical"></div>
              <div className="routed-item">🛠️ <b>24</b></div>
            </div>
          </div>

          <div className="stat-box">
            <span className="label">Overdue for Remediation</span>
            <span className="value blue">54</span>
          </div>
        </div>

        {/* RIGHT – SCORE INFO */}
        <div className="score-info">
          <h4 className="section-title">Score increased by 25 points</h4>

          <ul className="insight-list">
            <li><span className="dot"></span><b>30%</b> of assets missed scan due dates.</li>
            <li><span className="dot"></span><b>40%</b> of exposures unassigned past due dates.</li>
            <li><span className="dot"></span><b>80%</b> of exposures past due dates.</li>
          </ul>

          <div className="divider"></div>

          <h4 className="section-title">Score Trend</h4>

          <div className="trend-wrapper">
            <div className="y-axis">
              <span>80</span>
              <span>40</span>
              <span>0</span>
            </div>

            <svg viewBox="0 0 240 100" className="trend">
              <path
                d="M0 55 C30 75, 60 65, 90 50 C120 40, 150 50, 180 45 C210 40, 230 35, 240 30 L240 100 L0 100 Z"
                fill="rgba(30,136,229,0.12)"
              />
              <path
                d="M0 55 C30 75, 60 65, 90 50 C120 40, 150 50, 180 45 C210 40, 230 35, 240 30"
                fill="none"
                stroke="#1e88e5"
                strokeWidth="2.5"
              />
              <circle cx="240" cy="30" r="4" fill="#1e88e5" />
            </svg>
          </div>

          <div className="x-axis">
            <span>M</span>
            <span>14 Jan</span>
            <span>7 Jan</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountOverview;
