# The anonymous course counter: setup for the director

The free course adds one to an anonymous count when someone starts it, passes a module test or passes the final exam. The count records only the event and the day. It does not record who they are, their name, their device or their location. This page shows you how to switch it on and how to read it.

Until you do these steps the counter does nothing and the site works exactly as before. You can do them any time.

You need: a Cloudflare login that can open the `iyp-web` Pages project, and about 10 minutes. The button names below come from Cloudflare's own documentation. Cloudflare sometimes renames things, so if a word is slightly different on your screen, pick the closest one.

## What gets counted

| Event | When it is counted |
|---|---|
| started | A learner finishes the first lesson (every check right) |
| module-1-passed to module-8-passed | A learner passes that module's test |
| completed | A learner passes the final exam |

Each browser sends each event once. The count can be a little too high if someone clears their browser data and starts again, and a little too low if they are offline or block the request. It is a rough guide, not an exact register.

## Step 1. Create the database

1. Sign in at dash.cloudflare.com.
2. In the left menu open **Storage & databases** (on some accounts it shows as **D1 SQL database**) and choose **D1 SQL database**.
3. Click **Create Database**.
4. Type the name `iyp-course-counter`. Leave the location as it is. Click **Create**.

## Step 2. Create the table

1. Open the new database and click the **Console** tab.
2. Copy this SQL exactly, paste it into the box and click **Execute**:

```sql
CREATE TABLE IF NOT EXISTS course_events (
  day TEXT NOT NULL,
  event TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, event)
);
```

3. Click the **Tables** tab. You should see `course_events`.

## Step 3. Connect the database to the website

1. In the left menu click **Workers & Pages** and open the project **iyp-web**.
2. Click **Settings**, then **Bindings**.
3. Click **Add**, then choose **D1 database**.
4. In **Variable name** type exactly `COURSE_DB` (capitals, underscore).
5. In **D1 database** choose `iyp-course-counter`.
6. If the screen has a Production and Preview choice, do this step once for **Production** and once for **Preview**. Click **Save**.

## Step 4. Set the password for the stats page

1. Still in the **iyp-web** project, click **Settings**, then **Variables and Secrets**.
2. Click **Add**.
3. In the name box type exactly `STATS_PASSWORD`.
4. In the value box type a long password that only you will use. Write it down in your password manager. Do not use your Cloudflare password.
5. Choose **Encrypt** (it may be called **Secret**), so the value is hidden after you save it.
6. Click **Save**. Do this for Production, and for Preview too if you want to try it there.

## Step 5. Redeploy

The new settings only start working on a new deployment.

1. Click **Deployments**.
2. Find the newest Production deployment and use its menu (three dots) to **Retry deployment**. If you do not see that, make any small change in the repository and let it deploy from `main` as normal.
3. Wait until the deployment says it succeeded.

## Step 6. Open the stats page

1. Go to `https://www.independentyouthpress.org.za/api/course-stats`.
2. Your browser asks for a user name and password. Type anything as the user name (for example `iyp`) and the password from Step 4.
3. You see two tables: the total and the last 30 days for each event, and a day-by-day table. A fresh counter shows zeros.

The page is private. It is never listed in search, and it is not in the sitemap. It stays shut if `STATS_PASSWORD` is missing, so it can never open without a password.

## Check that it is counting

1. Open the course in a private browser window and finish the first lesson (answer its check questions).
2. Reload the stats page. The `Started` line should be 1.

## If something looks wrong

- **The stats page says it is not switched on.** `STATS_PASSWORD` is missing, or you have not redeployed since adding it (Steps 4 and 5).
- **It says the database is not connected.** The binding name must be exactly `COURSE_DB` (Step 3), then redeploy.
- **It says the database could not be read.** The table is missing. Run the SQL in Step 2 again.
- **Everything is zero after real use.** Check that Step 5 finished. Learners who block all requests, or are offline, are not counted.
- **To turn the counter off,** remove the `COURSE_DB` binding and redeploy. The course carries on working and nothing more is counted.

## What the counter never does

It stores no IP address, no browser details, no name, no ID and no cookie. The course page sends only the event name. The request goes to this website itself and to no other site. The privacy policy says so in plain words.
