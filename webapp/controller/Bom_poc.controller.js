sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("poc1.controller.Bom_poc", {
        onInit() {
            this._chartData = {
                headcount: {
                    main: [
                        { label: "Engineering", value: 35 },
                        { label: "Sales", value: 25 },
                        { label: "Support", value: 20 },
                        { label: "HR", value: 20 }
                    ],
                    title: "35%",
                    subtitle: "Engineering",
                    insight: {
                        title: "Top Team",
                        description: "Engineering leads the workforce distribution with strong delivery coverage.",
                        metric: "Active employees: 420"
                    }
                },
                attendance: {
                    main: [
                        { label: "On Time", value: 92 },
                        { label: "Remote", value: 88 },
                        { label: "Late", value: 6 },
                        { label: "Leave", value: 4 }
                    ],
                    title: "92%",
                    subtitle: "On time",
                    insight: {
                        title: "Attendance Pulse",
                        description: "Attendance remains healthy with a strong remote-work mix.",
                        metric: "Average attendance: 90%"
                    }
                },
                attrition: {
                    main: [
                        { label: "Stable", value: 78 },
                        { label: "Risk", value: 12 },
                        { label: "New Hire", value: 6 },
                        { label: "Exit", value: 4 }
                    ],
                    title: "78%",
                    subtitle: "Stable",
                    insight: {
                        title: "Retention Focus",
                        description: "Most teams are stable, but retention support is needed in high-risk zones.",
                        metric: "Attrition risk: 12%"
                    }
                }
            };

            this.byId("chartMode").attachSelectionChange(this.onChartModeChange, this);
            this._renderChart("headcount");
        },

        onChartModeChange(oEvent) {
            this._renderChart(oEvent.getParameter("key"));
        },

        _renderChart(mode) {
            const data = this._chartData[mode];
            const mainContent = this._buildChartHtml(data);
            const insightContent = this._buildInsightHtml(data.insight);

            this.byId("mainChartHtml").setContent(mainContent);
            this.byId("insightChartHtml").setContent(insightContent);
        },

        _buildChartHtml(data) {
            const colors = ["#0f6ccd", "#36a2eb", "#8ed1fc", "#f59e0b"];
            const radius = 58;
            const circumference = 2 * Math.PI * radius;
            let cumulative = 0;
            let segments = "";
            let legend = "";
            const total = data.main.reduce((sum, item) => sum + item.value, 0);

            data.main.forEach((item, index) => {
                const ratio = item.value / total;
                const length = ratio * circumference;
                const offset = -cumulative;
                cumulative += length;

                segments += `<circle cx="90" cy="90" r="${radius}" fill="none" stroke="${colors[index]}" stroke-width="34" stroke-dasharray="${length} ${circumference - length}" stroke-dashoffset="${offset}" transform="rotate(-90 90 90)" />`;
                legend += `<div style="display:flex;align-items:center;margin-top:6px;"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${colors[index]};margin-right:8px;"></span><span>${item.label}: ${item.value}%</span></div>`;
            });

            return `
                <div style="padding:0.25rem 0.25rem 0.5rem 0.25rem;">
                    <svg viewBox="0 0 180 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="90" cy="90" r="${radius}" fill="none" stroke="#e9ecef" stroke-width="34" />
                        ${segments}
                        <circle cx="90" cy="90" r="28" fill="#ffffff" />
                        <text x="90" y="84" text-anchor="middle" font-size="14" fill="#334" font-family="Arial">${data.title}</text>
                        <text x="90" y="105" text-anchor="middle" font-size="11" fill="#667" font-family="Arial">${data.subtitle}</text>
                    </svg>
                    <div style="margin-top:8px; font-size:0.9rem; color:#445;">${legend}</div>
                </div>`;
        },

        _buildInsightHtml(insight) {
            return `
                <div style="padding:0.25rem 0.25rem 0.5rem 0.25rem;">
                    <div style="font-weight:600; color:#1f2937;">${insight.title}</div>
                    <div style="margin-top:6px; color:#475569; line-height:1.4;">${insight.description}</div>
                    <div style="margin-top:10px; padding:8px; border-radius:8px; background:#f5f8ff; color:#0f6ccd; font-weight:600;">${insight.metric}</div>
                </div>`;
        }
    });
});