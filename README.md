# StarApp

![StarApp logo](./docs/images/logo.jpg)

## Overview

StarApp is an Android mobile application designed to motivate users to exercise, complete household chores, study, and perform other productive activities by rewarding them with stars.

Earned stars can be redeemed for various rewards, such as treats, screen time, drinks, or any custom rewards defined by the user.

The application is especially suitable for families, children, and anyone who wants to increase motivation for everyday tasks through gamification. All completed activities, earned stars, and redeemed rewards are stored in the application's history for future reference.

![StarApp start](./docs/images/start.jpg)

## Key Features

### Earning Stars

Users can record completed activities and exercises in the application. Star rewards are calculated based on the activity type, duration, and intensity.

#### Example Star Rewards

| Activity               | Reward |
| ---------------------- | ------ |
| 15 minutes of regular exercise | ⭐ 1    |
| 30 minutes of cleaning | ⭐ 2    |
| 30 minutes of walking | ⭐ 2    |
| 60 minutes at the gym | ⭐ 4    |
| 60 minutes of swimming | ⭐ 4    |
| 30 minutes of intensive walking | ⭐ 4    |
| 5 minutes of high-intensity exercise | ⭐ 1    |
| 5 minutes of fencing or boxing | ⭐ 1    |
| Cleaning a toilet | ⭐ 1    |
| Grocery shopping | ⭐ 1    |
| 1 hour of pancake baking | ⭐ 2    |


---

**Example Activities and Star Rewards**

![StarApp exercises](./docs/images/exercises-choices.jpg)



### Redeeming Rewards

Earned stars can be exchanged for rewards. Users can freely create their own rewards and define the star cost for each reward. When a reward is redeemed, the star balance is automatically reduced.



#### Example Rewards

| Reward    | Cost |
| --------- | ---- |
| Small bag of chips | ⭐ 4  |
| 0.5 L ice cream | ⭐ 2  |
| 1 L ice cream  | ⭐ 4  |
| Ice cream cone or popsicle | ⭐ 1  |
| Energy drink | ⭐ 1  |
| Soft drink | ⭐ 1  |
| Sweet bun | ⭐ 1  |
| Donut | ⭐ 1  |
| Slice of cake | ⭐ 1  |
| Muffin   | ⭐ 1  |
| Pack of cookies | ⭐ 4  |
| Half pack of cookies| ⭐ 2  |
| Chocolate bar | ⭐ 1  |
| Small candy bag | ⭐ 4  |
| Candy bag | ⭐ 6  |
| Alcoholic drink | ⭐ 1  |

---

**Example Rewards and Costs**

![StarApp rewards view](./docs/images/rewards.jpg)

## Application Usage

### Activity Page

On the Activity Page, users can:

* Add new activities.
* Delete existing activities.
* Select a completed activity.
* Define the activity duration.
* Choose the exercise intensity level.
* Earn stars automatically according to predefined rules.
* View their current star balance at the top of the page.


**Add new activities:**
![StarApp new exercise](./docs/images/new-exercise.jpg)


**Example of adding new activities:**
![StarApp adding new exercises](./docs/images/new-exercise2.jpg)


**Example of Earning stars:**

![StarApp exercise done](./docs/images/exercise-done.jpg)



### Rewards Shop

On the Rewards Shop page, users can:

* Add new rewards.
* Remove rewards.
* Browse available rewards.
* View reward costs in stars.
* Redeem rewards using earned stars.
* Track their remaining star balance.


**Add new reward:**

![StarApp reward](./docs/images/new-reward.jpg)


**Example of to redeem reward:**

![StarApp redeem reward](./docs/images/redeem-reward.jpg)



**The star count has decreased by one:**

![StarApp redeemed reward](./docs/images/reward-redeemed.jpg)



**Manage Rewards:**

![StarApp Manage Rewards](./docs/images/edit-reward.jpg)



### History

The History section stores:

* All completed activities.
* Earned stars.
* Redeemed rewards.
* Dates and times of all events.

**History View**

![StarApp history](./docs/images/history.jpg)


## New Features

StarApp includes date and time management features:

* Activities can be recorded with an exact date and time.
* Reward redemptions can be timestamped.
* Historical records can be sorted chronologically.


**Example of activities being recorded:**

![StarApp time](./docs/images/exercise-timing.jpg)


**Example of choosing an exact time:**

![StarApp time](./docs/images/time-clock.jpg)


**Example of choosing an exact date:**

![StarApp date](./docs/images/time-date.jpg)


## End-of-Year Bonus System

StarApp encourages long-term saving and goal setting.

If a user has accumulated more than **1,000 unused stars** by the end of the year, they can exchange them for a special grand reward.

This allows users to choose between spending stars on smaller everyday rewards or saving them for a larger long-term goal.


## Benefits

* Increases motivation for exercise.
* Encourages completing household chores.
* Makes achieving goals fun and game-like.
* Teaches reward management and saving habits.
* Suitable for children, teenagers, and adults.
* Provides a clear history of personal progress and activity.


## Technology

* Android application
* Local data storage
* User-specific star tracking
* Customizable activities and rewards



# Expo app

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
