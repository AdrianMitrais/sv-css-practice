import type { Load } from "@sveltejs/kit";
import { dailyLife } from "./dailyLifeSample";

export const load : Load = () => {
    return {
        dailyActivities: dailyLife.map((oneDay) => ({
            day: oneDay.day,
            activities: oneDay.activities
        }))
    };
}