// material
import { Box, Grid, Container, Typography } from "@mui/material";
// components
import Page from "../components/Page";
import {
  AppNewUsers,
  AppBugReports,
  AppItemOrders,
  AppNewsUpdate,
  AppWeeklySales,
  AppOrderTimeline,
  AppCurrentVisits,
  AppWebsiteVisits,
  AppConversionRates,
} from "../sections/@dashboard/app";

// ----------------------------------------------------------------------

export default function DashboardApp() {
  // ✅ MOCK DATA (NO BACKEND REQUIRED)
  const data = {
    membersCount: 120,
    trainersCount: 6,
    unpaidCount: 4,
    totalIncome: 56000,
    table: [],
    sportTypesByIncome: [],
    sportsByMembers: [],
    notifications: [],
    todaySchedule: [],
  };

  return (
    <Page title="Dashboard | GymInsight">
      <Container maxWidth="xl">
        <Box sx={{ pb: 5 }}>
          <Typography variant="h4">Hi, Welcome back 👋</Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <AppWeeklySales data={data.membersCount} />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <AppNewUsers data={data.trainersCount} />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <AppBugReports data={data.unpaidCount} />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <AppItemOrders data={data.totalIncome} />
          </Grid>

          <Grid item xs={12} md={6} lg={8}>
            <AppWebsiteVisits data={data.table} />
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <AppCurrentVisits data={data.sportTypesByIncome} />
          </Grid>

          <Grid item xs={12}>
            <AppConversionRates data={data.sportsByMembers} />
          </Grid>

          <Grid item xs={12} md={6} lg={8}>
            <AppNewsUpdate data={data.notifications} />
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <AppOrderTimeline data={data.todaySchedule} />
          </Grid>
        </Grid>
      </Container>
    </Page>
  );
}
