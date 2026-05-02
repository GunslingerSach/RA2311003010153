import express from 'express';
// import { Log } from 'logging_middleware';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
    // Log("backend", "info", "controller", "Health check passed for vehicle maintenance scheduler");
    res.json({ status: "OK", service: "vehicle_maintence_scheduler" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Vehicle Maintenance Scheduler running on port ${PORT}`);
    // Log("backend", "info", "server", `Server started on port ${PORT}`);
});
