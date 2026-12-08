import { test, Page, expect } from "@playwright/test";


test(`Verify Get API with all booking Id`, async ({ request }) => {

    const url = 'https://restful-booker.herokuapp.com/booking';
    const method = "GET";
    const headers = {
        Accept: 'application/json'
    }

    console.log("==================Request===========================");
    console.log(`Url              : `, url);
    console.log(`Method              : `, method);
    console.log(`headers              : `, headers);

    const response = await request.get(url);

    console.log("==================Response===========================");
    console.log(`status code              : `, response.status());
    console.log(`response              : `, await response.json());

    expect(await response.ok()).toBeTruthy();
    const result = await response.json();
    expect(await result[0].bookingid).toBe(1)
});


test(`Verify Get API with single booking Id`, async ({ request }) => {

    const url = `https://restful-booker.herokuapp.com/booking/1`;
    const method = "GET";
    const headers = {
        Accept: 'application/json'
    }

    console.log("==================Request===========================");
    console.log(`Url              : `, url);
    console.log(`Method              : `, method);
    console.log(`headers              : `, headers);

    const response = await request.get(url);

    console.log("==================Response===========================");
    console.log(`status code              : `, response.status());
    console.log(`response                 : `, await response.json());

    expect(await response.ok()).toBeTruthy();
    const result = await response.json();
    expect(await result.firstname).toBe('Sally');
    expect(await result.lastname).toBe('Smith');
    expect(await result.depositpaid).toBe(true);
});


test(`Verify Get API with query parameter`, async ({ request }) => {

    const url = 'https://reqres.in/api/users';
    const method = "GET";
    const headers = {
        Accept: 'application/json'
    }
    const params = {
       page: 2
    }

    console.log("==================Request===========================");
    console.log(`Url              : `, url);
    console.log(`Method              : `, method);
    console.log(`headers              : `, headers);

    const response = await request.get(url, {
        headers,
        params
    });

    console.log("==================Response===========================");
    console.log(`status code              : `, response.status());
    console.log(`response                 : `, await response.json());

    expect(await response.ok()).toBeTruthy();
    const result = await response.json();
    expect(await result.page).toBe(2);
    expect(await result.data[0].first_name).toBe('Michael');
    expect(await result.data[0].last_name).toBe('Lawson');
});
