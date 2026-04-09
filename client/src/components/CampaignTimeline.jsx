import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date()),
  getDay,
  locales,
});

const safeDate = (value) => {
  if (!value) return new Date();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? new Date() : date;
};

function CampaignTimeline({ campaigns }) {
  const events = (campaigns || []).map((campaign) => {
    const start = safeDate(campaign.startDate || campaign.endDate);
    const end = safeDate(campaign.endDate || campaign.startDate || campaign.startDate || campaign.endDate);
    return {
      title: campaign.name || "Campaign",
      start,
      end: end < start ? start : end,
    };
  });

  if (!campaigns || campaigns.length === 0) {
    return (
      <div className="campaigns-timeline-empty" style={{ padding: "24px", textAlign: "center", color: "#666" }}>
        No campaigns scheduled.
      </div>
    );
  }

  return (
    <div className="campaigns-timeline" style={{ minHeight: "420px", padding: "20px", background: "#fff", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.04)" }}>
      <h3 style={{ marginBottom: "16px" }}>Campaign Timeline</h3>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 360 }}
        views={["month"]}
        defaultView="month"
        popup
      />
    </div>
  );
}

export default CampaignTimeline;
