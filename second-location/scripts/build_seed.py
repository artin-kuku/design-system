#!/usr/bin/env python3
"""Merge the Nov 23 screened-places export with the shortlist the team is actually working."""

import csv
import json
import re
from pathlib import Path
from urllib.parse import urlparse

CSV = Path("/tmp/kuku-uploads/KUKU_All_Screened_Places.csv")
OUT = Path(__file__).resolve().parents[1] / "data" / "seed.json"


def chk(label, state, detail):
    return {"label": label, "state": state, "detail": detail}


def link(kind, label, url):
    return {"kind": kind, "label": label, "url": url}


def broker(name, firm="", email="", phone="", state="", sent_on="", question="", thread_url=""):
    return {
        "name": name,
        "firm": firm,
        "email": email,
        "phone": phone,
        "state": state,
        "sent_on": sent_on,
        "question": question,
        "thread_url": thread_url,
    }


FEATURED = [
    {
        "id": "4963-w-sunset-blvd",
        "property_id": "CF-36703335",
        "address": "4963 W Sunset Blvd",
        "unit": "End unit",
        "city": "Los Angeles",
        "neighborhood": "East Hollywood",
        "zip": "90027",
        "tier": "board",
        "status": "sent",
        "rank": 1,
        "headline": "Lowest plausible rent. Sunset glass.",
        "summary": "A former Mediterranean counter faces Sunset, with rear parking off the alley. The newer flyer prices the unit at $3,932 a month including stated NNN, on 983 square feet. The brokerage site quotes $4,503 base plus NNN, and a different size. Resolve that in writing before anyone tours.",
        "watchouts": "The building has been marketed since July 2025. Lory’s is marked closed in a review directory and still has a website, so the last day of trade is not established. Kaiser has its own cafeteria. New York Cafe next door already sells wraps and kefta. Trees can hide the west-end sign.",
        "sqft": "983 SF on the flyer · 944 SF on the brokerage site",
        "rent_monthly": 3932,
        "rent_label": "$3,932 / mo including stated NNN",
        "rent_note": "Alternative published quote is $4,503 base plus unknown NNN. Not confirmed in writing.",
        "rent_all_in": False,
        "prior_use": "Lory’s, Mediterranean counter",
        "evidence_stage": "Address-specific listing reviewed",
        "geography": "City of Los Angeles",
        "next_action": "Robert Ip owes a reconciled size, the full monthly bill, Lory’s last day, and what equipment stays.",
        "links": [
            link("listing", "CityFeet listing", "https://www.cityfeet.com/cont/listing/4951-4963-sunset-blvd-los-angeles-ca-90027/cs36703335"),
            link("listing", "LoopNet listing", "https://www.loopnet.com/Listing/4951-4963-Sunset-Blvd-Los-Angeles-CA/36703335/"),
            link("flyer", "Suite flyer (PDF)", "https://images1.cityfeet.com/d2/i9YfpX7ILU58sgg4YXMjJ8cn_1X1jqevUD7hkIEpToU/document.pdf"),
            link("terms", "CBC brokerage page", "https://www.cbcworldwide.com/properties/3MEHB7/4951-4963-w-sunset-blvd"),
            link("news", "Lory’s directory card", "https://www.restaurantji.com/ca/los-angeles/lorys-restaurant-/"),
            link("other", "Kaiser Los Angeles Medical Center", "https://healthy.kaiserpermanente.org/southern-california/facilities/Los-Angeles-Medical-Center-100099"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=4963%20W%20Sunset%20Blvd%2C%20Los%20Angeles%2C%20CA%2090027"),
            link("email", "Sent thread in Artin’s Gmail", "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080c7db644acd"),
        ],
        "broker": broker(
            "Robert Ip",
            "CBC",
            "robert.ip@cbcnrt.com",
            "626-394-2527",
            "Sent by Artin · awaiting reply",
            "2026-11-23",
            "Which rent and square footage apply to the end unit, and what is the full monthly landlord bill?",
            "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080c7db644acd",
        ),
        "checks": [
            chk("Street glass and its own door", "clear", "Ground-floor end unit with Sunset-facing glass and rear alley parking."),
            chk("Written all-in rent", "concern", "Flyer implies $3,932 including stated NNN. Brokerage site implies $4,503 base plus NNN."),
            chk("Square footage", "concern", "983 SF on the August 2026 flyer. 944 SF on the brokerage site."),
            chk("Prior operator’s last day", "open", "Lory’s served Mediterranean food here. Closed in a directory, website still up. Last trading day unknown."),
            chk("Permitted reheating, no new hood assumed", "open", "Former food counter. Confirm delivery condition and equipment before planning a menu."),
            chk("Lunch demand past Kaiser’s cafeteria", "open", "Walk the route from a Kaiser exit at lunch. Count the café next door."),
            chk("Block loss history", "clear", "No robbery or burglary case returned for the 4900 block of Sunset, Nov 2025–Oct 2026. A robbery did return on the adjacent 5000 block. Block data is not this door."),
            chk("Sign rights", "open", "Trees interrupt the long view. Ask what sign the end unit actually gets."),
        ],
    },
    {
        "id": "3150-wilshire-blvd-112",
        "property_id": "CF-42742989",
        "address": "3150 Wilshire Blvd",
        "unit": "Suite 112",
        "city": "Los Angeles",
        "neighborhood": "Koreatown",
        "zip": "90010",
        "tier": "board",
        "status": "replied",
        "rank": 2,
        "headline": "The corner. Former Starbucks.",
        "summary": "The floor plan puts suite 112 on the Wilshire and Vermont corner, across from the Metro station. Former Starbucks, a shared grease interceptor, and substantial electrical service. Asking rent is $7,516 base before pass-throughs, on an advertised ten-year term. The test is whether people actually cross to this door at lunch and dinner.",
        "watchouts": "Johnny Choi replied on November 23 and asked for a business plan, a construction budget, the menu, and guarantor financials. The agreed reply thanks him and holds the financials until food use, possession, all-in rent, and a shorter term are answered. Three Koreatown Starbucks closures were reported in September 2025. A police block record cannot name this suite.",
        "sqft": "1,879 SF",
        "rent_monthly": 7516,
        "rent_label": "$7,516 / mo base, NNN unknown",
        "rent_note": "Base rent only. Pass-throughs are not in this number. Advertised term is ten years.",
        "rent_all_in": False,
        "prior_use": "Starbucks",
        "evidence_stage": "Address-specific listing reviewed",
        "geography": "City of Los Angeles",
        "next_action": "Get food use, possession, total monthly rent, and the shortest term in writing. Then decide what to send.",
        "links": [
            link("listing", "CityFeet listing", "https://www.cityfeet.com/cont/listing/3150-wilshire-blvd-los-angeles-ca-90010/cs42742989"),
            link("flyer", "Brochure and floor plan (PDF)", "https://images1.cityfeet.com/d2/pVw5jzlLkQrb6vmrsXgWeu4CP_9VCVwBwCuwjwOTXNQ/document.pdf"),
            link("news", "Korea Daily · Starbucks closures", "https://www.koreadaily.com/article/20250928191844757"),
            link("other", "Metro station profile (PDF)", "https://www.metro.net/documents/2025/01/51-wilshire-vermont-metro-stationpdf/"),
            link("other", "Public menu · kukucafe.com", "https://kukucafe.com"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=3150%20Wilshire%20Blvd%20%23112%2C%20Los%20Angeles%2C%20CA%2090010"),
            link("email", "Sent thread in Artin’s Gmail", "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080c759b3200f"),
        ],
        "broker": broker(
            "Johnny Choi",
            "Lift Commercial",
            "johnny@liftcommercial.com",
            "213-819-2054",
            "Reply received · underwriting requested",
            "2026-11-23",
            "What is the total monthly rent, when could we take the space, does the landlord accept our food use, and will the owner consider less than ten years?",
            "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080c759b3200f",
        ),
        "checks": [
            chk("Corner and street entrance", "clear", "Plan places #112 on the Wilshire/Vermont corner. Brochure identifies intersection signage."),
            chk("Written all-in rent", "blocked", "Only base rent is published. NNN and the trailing reconciliation are unanswered."),
            chk("Lease term", "concern", "Ten years is the advertised term. We asked whether a shorter term exists. Unanswered."),
            chk("Landlord accepts KUKU’s food use", "open", "Do not send guarantor financials until this is yes, in writing."),
            chk("Possession date", "open", "Last occupancy and marketing dates not confirmed."),
            chk("Customers crossing from Metro", "open", "The station is across the street. Count the cross at 11:30, 3:00, and 5:30 before treating the corner as demand."),
            chk("Parking validation for a short visit", "open", "Ask whether garage validation works for a ten-minute pickup."),
            chk("Block loss history", "concern", "Two robberies and four burglaries on the 3100 block of Wilshire in the year. Premises coded residential, MTA, or parking. Not this suite. Still ask the manager."),
        ],
    },
    {
        "id": "10438-national-blvd",
        "property_id": "CF-42598402",
        "address": "10438 National Blvd",
        "unit": "Corner restaurant",
        "city": "Los Angeles",
        "neighborhood": "Palms",
        "zip": "90034",
        "tier": "board",
        "status": "sent",
        "rank": 3,
        "headline": "Clearest published price. Two hoods.",
        "summary": "A 1,191 square foot corner with wraparound glass at the signal and two existing hoods. The broker’s math is about $9,290 a month including estimated NNN. The Vegan Joint’s owner attributed the chain’s closure to debt, not to this sidewalk. Weekday trade has to be counted apart from the Sunday farmers market.",
        "watchouts": "Two LAPD cases on the 10400 block are coded as restaurant burglaries, July 28 and August 4, 2026. The dataset hides the restaurant names. Get the owner’s loss history and an insurance quote before spending money on plans. Metered street parking. Confirm where a commissary drop can stop.",
        "sqft": "1,191 SF",
        "rent_monthly": 9290,
        "rent_label": "$9,290 / mo including estimated NNN",
        "rent_note": "Broker figure $7,741.50 base plus $1,548.30 estimated NNN. A conflicting annual basis showed up on PropertyShark and is not resolved.",
        "rent_all_in": False,
        "prior_use": "The Vegan Joint",
        "evidence_stage": "Address-specific listing reviewed",
        "geography": "City of Los Angeles",
        "next_action": "Rafael Padilla owes equipment, loading, and whether this frontage has a loss history.",
        "links": [
            link("listing", "PAR Commercial listing", "https://parcommercial.com/property/10438-national-blvd-los-angeles-ca-90034/"),
            link("listing", "CityFeet listing", "https://www.cityfeet.com/cont/listing/10422-10438-national-blvd-los-angeles-ca-90034/cs42598402"),
            link("flyer", "National Boulevard brochure (PDF)", "https://parcommercial.com/wp-content/uploads/2026/10/National-Boulevard-10438.pdf"),
            link("news", "VegNews · Vegan Joint closings", "https://vegnews.com/the-vegan-joint-closing-all-locations"),
            link("news", "Westside Today · owner interview", "https://westsidetoday.com/2026/09/03/the-vegan-joint-closes-all-los-angeles-locations-after-20-years/"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=10438%20National%20Blvd%2C%20Los%20Angeles%2C%20CA%2090034"),
            link("email", "Sent thread in Artin’s Gmail", "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080c6d7bf8fee"),
        ],
        "broker": broker(
            "Rafael Padilla",
            "PAR Commercial",
            "rafael@parcommercial.com",
            "310-395-2663 ext. 102",
            "Sent by Artin · awaiting reply",
            "2026-11-23",
            "What equipment stays, where can drivers stop, and has this storefront had break-ins?",
            "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080c6d7bf8fee",
        ),
        "checks": [
            chk("Corner glass and the signal", "clear", "Broker photo shows an awning-wrapped corner and the entrance at the signal."),
            chk("Two hoods, kitchen layout", "clear", "Plan allocates about 149 SF to kitchen and 20 SF to prep. Two hoods are listed. Confirm they convey."),
            chk("Written all-in rent", "concern", "Estimated NNN, not a reconciled bill. PropertyShark showed a conflicting annual basis."),
            chk("Why the last operator left", "clear", "Owner described chain-wide debt. That is not this door’s sales. Still ask for the unit’s own history."),
            chk("Loss history of this frontage", "concern", "Two restaurant burglaries on the hundred block. Names withheld. Not yet tied to this address."),
            chk("Weekday demand, not the Sunday market", "open", "County market is at 10420 National. Count an ordinary weekday against Lokal across the street."),
            chk("Commissary loading", "open", "Metered curb. Need a legal place for the Inglewood drop."),
            chk("Key money", "open", "Ask whether any key money is attached. None is confirmed."),
        ],
    },
    {
        "id": "7959-melrose-ave",
        "property_id": "CF-29523565",
        "address": "7959 Melrose Ave",
        "unit": "7955–7959",
        "city": "Los Angeles",
        "neighborhood": "Melrose",
        "zip": "90046",
        "tier": "board",
        "status": "watch",
        "rank": None,
        "headline": "Transfer price disagrees with itself.",
        "summary": "An operating sandwich shop is advertised with sinks, drains, and refrigeration, about 1,000 square feet at $6,000 a month base NNN. The online key money says $40,000. The linked flyer says $120,000. Sì Roma was reviewed on its own in September 2024. A second listing at the building is marked off market.",
        "watchouts": "Do not treat either key-money number as real until Armen reconciles them. Mandatory charges on top of the $6,000 base are unknown. Availability conflicts with the off-market page.",
        "sqft": "1,000 SF",
        "rent_monthly": 6000,
        "rent_label": "$6,000 / mo base NNN",
        "rent_note": "Base only. Key money is either $40,000 or $120,000 depending on which document you open.",
        "rent_all_in": False,
        "prior_use": "Sì Roma, sandwich shop",
        "evidence_stage": "Hold · marketed transfer; availability conflicts",
        "geography": "City of Los Angeles",
        "next_action": "Armen Tchapanian needs to say which transfer price is real, and whether the shop is actually available.",
        "links": [
            link("listing", "CityFeet listing", "https://www.cityfeet.com/cont/listing/7955-7959-melrose-ave-los-angeles-ca-90046/cs29523565"),
            link("flyer", "Illi flyer (PDF) · $120,000 figure", "https://images1.cityfeet.com/d2/NDIQ2NrdaVyq0KiqZ2siiWqpDqBebkReO9xJKn38p1A/document.pdf"),
            link("listing", "Second page · marked off market", "https://www.cityfeet.com/cont/listing/7955-7959-melrose-ave-los-angeles-ca-90046/cs35624517"),
            link("news", "The Infatuation · Sì Roma", "https://www.theinfatuation.com/los-angeles/reviews/si-roma"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=7959%20Melrose%20Ave%2C%20Los%20Angeles%2C%20CA%2090046"),
            link("email", "Sent thread in Artin’s Gmail", "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080c5adc50a80"),
        ],
        "broker": broker(
            "Armen Tchapanian",
            "",
            "",
            "",
            "Sent by Artin · awaiting reply",
            "2026-11-23",
            "Is the transfer price $40,000 or $120,000? The listing and the brochure disagree.",
            "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080c5adc50a80",
        ),
        "checks": [
            chk("Actually available", "concern", "One page is a live transfer. Another page at the building is off market."),
            chk("Key money", "blocked", "$40,000 online versus $120,000 in the flyer. Unresolved."),
            chk("All-in rent", "open", "$6,000 base. NNN not itemized."),
            chk("Street entrance", "open", "Advert describes an operating shop. Confirm the door and the sign."),
            chk("Equipment stays", "open", "Sinks, drains, and refrigeration are claimed. Get a list."),
        ],
    },
    {
        "id": "513-515-s-western-ave",
        "property_id": "WATCH-513-515-S-WESTERN",
        "address": "513–515 S Western Ave",
        "unit": "Two planned restaurants",
        "city": "Los Angeles",
        "neighborhood": "Koreatown",
        "zip": "90020",
        "tier": "board",
        "status": "watch",
        "rank": None,
        "headline": "A permit, not a listing.",
        "summary": "An October 22, 2026 permit report describes retail converting into two restaurant shells. There is no asking rent, no suite plan, and no confirmed leasing agent. The note to the Wilshire Center BID asked who actually leases them.",
        "watchouts": "A permit is not a landlord. Tenant commitments and delivery dates are unknown. Do not tour off a data feed.",
        "sqft": "Unknown",
        "rent_monthly": None,
        "rent_label": "Rent unknown",
        "rent_note": "The reported $160,000 construction value is not a rent quote.",
        "rent_all_in": False,
        "prior_use": "Retail, planned restaurant shells",
        "evidence_stage": "Watch · permit signal only",
        "geography": "City of Los Angeles",
        "next_action": "Wait for the BID to name a leasing contact. No rent conversation until then.",
        "links": [
            link("other", "Permit report", "https://comingsoonproject.com/project/restaurant-build-out-at-513-515-s-western-ave-los-angeles-a571c2/"),
            link("other", "Permit boards · HVAC feed", "https://permitboards.com/coverage/los-angeles-ca/hvac/"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=513%20S%20Western%20Ave%2C%20Los%20Angeles%2C%20CA%2090020"),
            link("email", "Sent thread in Artin’s Gmail", "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080ca7ae5c3a4"),
        ],
        "broker": broker(
            "Wilshire Center Business Improvement District",
            "WCBID",
            "",
            "",
            "Sent by Artin · awaiting an introduction",
            "2026-11-23",
            "Who handles leasing for the two proposed restaurant spaces?",
            "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080ca7ae5c3a4",
        ),
        "checks": [
            chk("A real listing exists", "blocked", "Permit signal only. No brochure, no rent, no named landlord."),
            chk("Street frontage", "open", "Not verified from the permit feed."),
            chk("Delivery date", "open", "Unknown."),
            chk("Two shells or one door", "open", "Suite assignments are unknown."),
        ],
    },
    {
        "id": "7953-santa-monica-blvd",
        "property_id": "WATCH-7953-SANTA-MONICA",
        "address": "7953 Santa Monica Blvd",
        "unit": "Former Employees Only",
        "city": "West Hollywood",
        "neighborhood": "West Hollywood",
        "zip": "90046",
        "tier": "board",
        "status": "watch",
        "rank": None,
        "headline": "Closed. Not yet offered.",
        "summary": "Employees Only’s operator site confirms the address. Eater reported a last service on September 27, 2026. The owner cited costs and weaker demand, and one account mentioned damage to the air conditioning. Nothing yet shows the space is for lease, or who would lease it.",
        "watchouts": "The email went to the former operator for an introduction, not to a listing broker. A closure is not availability. Do not infer a pattern of burglaries. The record does not support that.",
        "sqft": "Unknown",
        "rent_monthly": None,
        "rent_label": "Rent unknown",
        "rent_note": "Lease availability and any transfer price are unconfirmed.",
        "rent_all_in": False,
        "prior_use": "Employees Only",
        "evidence_stage": "Watch · operator closure only",
        "geography": "West Hollywood",
        "next_action": "Find out if the space is already spoken for, and who leases it.",
        "links": [
            link("news", "Eater · closure roundup", "https://la.eater.com/restaurant-closings/306709/rossoblu-employees-los-angeless-restaurant-closures-nightlife"),
            link("other", "Midnight Hospitality · operator", "https://www.midnighthospitalitygroup.com/midnight-project-eola-llc"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=7953%20Santa%20Monica%20Blvd%2C%20West%20Hollywood%2C%20CA%2090046"),
            link("email", "Sent thread in Artin’s Gmail", "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080cba1804d68"),
        ],
        "broker": broker(
            "Tom Sopit",
            "Midnight Hospitality Group",
            "",
            "",
            "Sent by Artin · awaiting an introduction",
            "2026-11-23",
            "Is the space already spoken for, and who handles leasing?",
            "https://mail.google.com/mail/u/?authuser=artin%40kukucafe.com#all/1a2080cba1804d68",
        ),
        "checks": [
            chk("On the market", "blocked", "Closure reported. No listing, no rent, no leasing agent verified."),
            chk("Why it closed", "clear", "Owner cited costs and weaker demand. One note of AC damage. Not a burglary pattern."),
            chk("Street door on Santa Monica Blvd", "open", "Address is confirmed by the operator. Sign rights and the actual frontage still need a look, if it ever lists."),
            chk("WeHo, not the City of Santa Monica", "clear", "Santa Monica Boulevard in West Hollywood is inside the search."),
        ],
    },
    {
        "id": "3300-w-6th-st-unit-4",
        "property_id": "",
        "address": "3300 W 6th St",
        "unit": "Unit 4",
        "city": "Los Angeles",
        "neighborhood": "Koreatown",
        "zip": "90020",
        "tier": "board",
        "status": "hold",
        "rank": None,
        "headline": "Boba counter. Operating. Do not walk in.",
        "summary": "A syndicated listing offers the business assets for $88,000 and a new lease through September 2032 at about $8,862 a month all-in, on 1,135 square feet. Base is described as about $6,700 plus NNN. It sits on 6th next to Oakobing. The brand and recipes are excluded. An inquiry to Sitong Liu was drafted and was not confirmed sent.",
        "watchouts": "The listing says the shop is operating and asks that staff and the day not be disturbed. Private showing only, by appointment. Do not conflate Unit 4 with the separate off-market restaurant page for the same street address, which was priced near $13,388 on 3,150 square feet. Street entrance, January possession, and permission to reheat KUKU’s food are not confirmed. All figures are the advertisement, not a landlord letter.",
        "sqft": "1,135 SF",
        "rent_monthly": 8862,
        "rent_label": "About $8,862 / mo, as advertised",
        "rent_note": "Advertised total. About $6,700 base plus NNN/CAM. Plus $88,000 for assets, negotiable or not unknown. New lease offered through September 2032 with a five-year option.",
        "rent_all_in": False,
        "prior_use": "Boba and beverage counter",
        "evidence_stage": "Syndicated listing · not confirmed with the seller",
        "geography": "City of Los Angeles",
        "next_action": "Confirm the 6th Street door, reheating rights, what $88,000 buys, and January possession. Do not visit the counter.",
        "links": [
            link("listing", "Listing card · Unit 4", "https://laratherealtor.com/listing/3300-w-6th-st-unit-4-los-angeles-ca-90020/"),
            link("listing", "MLS syndication · AR26240745", "https://www.ezhomesearch.com/propertydetails/us/ca/los-angeles/3300-6th-street-90020/ar26240745/"),
            link("listing", "Different space · building page, off market", "https://www.cityfeet.com/cont/listing/3300-w-6th-st-los-angeles-ca-90020/cs36949867"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=3300%20W%206th%20St%2C%20Los%20Angeles%2C%20CA%2090020"),
        ],
        "broker": broker(
            "Sitong Liu",
            "CBD Investment Inc.",
            "laratherealtor@gmail.com",
            "626-309-1900",
            "Draft written · not confirmed sent",
            "",
            "Can customers enter from 6th Street, will the landlord allow reheating and serving KUKU’s food, and what does the $88,000 buy?",
            "",
        ),
        "checks": [
            chk("Do not walk in", "blocked", "Operating business. Listing asks for a private showing and says not to disturb staff."),
            chk("This is Unit 4, not the other 3300 listing", "concern", "A separate CityFeet page for the address is off market at a much higher rent and a larger size."),
            chk("Direct entrance from 6th Street", "open", "Advertised as a storefront. Not verified in person, on purpose."),
            chk("All-in rent and the asset price", "concern", "Both numbers are the ad. $88,000 up front changes the deal more than the rent does."),
            chk("Reheating KUKU’s menu is allowed", "open", "Concept changes need the landlord. Beverage equipment is not a braise station."),
            chk("Possession in time for a January decision", "open", "Lease is described as new, through 2032. Handover date is not stated."),
        ],
    },
    {
        "id": "7525-w-sunset-blvd",
        "property_id": "",
        "address": "7525 W Sunset Blvd",
        "unit": "1st floor",
        "city": "Los Angeles",
        "neighborhood": "Hollywood",
        "zip": "90046",
        "tier": "board",
        "status": "hold",
        "rank": None,
        "headline": "Small former tea parlour. Cold kitchen.",
        "summary": "About 850 square feet at $5,525 modified gross. Bohemia Tea Parlour is the recorded prior use. A small counter could work if the landlord allows KUKU’s reheating. Do not borrow the cold kitchen or the tandem parking from 7515 next door. Those belong to a different bay.",
        "watchouts": "Price was quoted by two portals and the same agent. That is still not a full bill. Hot holding, the pylon, and the pickup spot are the questions.",
        "sqft": "850 SF",
        "rent_monthly": 5525,
        "rent_label": "$5,525 / mo modified gross",
        "rent_note": "Confirm which charges are excluded from modified gross.",
        "rent_all_in": False,
        "prior_use": "Bohemia Tea Parlour",
        "evidence_stage": "Reserve · lighter menu",
        "geography": "City of Los Angeles",
        "next_action": "Ask Rachel Adams which equipment and parking belong to 7525 only.",
        "links": [
            link("listing", "PropertyShark · the strip", "https://www.propertyshark.com/cre/commercial-property/us/ca/los-angeles/7507-7515-w-sunset-blvd/"),
            link("other", "County inspection · Bohemia Tea Parlour", "https://localhealthinspections.com/map/facility/bohemia-tea-parlour-7525-w-sunset-blvd-los-angeles-ca-90046-restaurant-0-30-seats-moderate-risk-la-county"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=7525%20W%20Sunset%20Blvd%2C%20Los%20Angeles%2C%20CA%2090046"),
        ],
        "broker": broker(
            "Rachel Adams",
            "",
            "",
            "818-697-9375",
            "Not contacted yet",
            "",
            "What equipment, parking, street entry, and sign belong to 7525, and is reheating allowed?",
            "",
        ),
        "checks": [
            chk("Its own door, not 7515’s", "concern", "Next door is a different bay. Do not assign its kitchen or parking here."),
            chk("Reheating allowed", "open", "Recorded as a cold kitchen tea parlour."),
            chk("Modified gross, itemized", "open", "$5,525. Exclusions unknown."),
            chk("Recent occupancy", "open", "Inspection record exists. Last day of trade not pinned down."),
        ],
    },
    {
        "id": "7158-melrose-ave",
        "property_id": "",
        "address": "7158 Melrose Ave",
        "unit": "7150 center, end bay",
        "city": "Los Angeles",
        "neighborhood": "Melrose",
        "zip": "90046",
        "tier": "board",
        "status": "hold",
        "rank": None,
        "headline": "Winchell’s still lists hours.",
        "summary": "A 1,000 square foot end bay at $7,500 base plus unknown NNN. The listing cites a pole sign, shared parking, and January availability. Winchell’s own site still publishes hours at this address, so possession is the first question, not the rent.",
        "watchouts": "CBS reported a forced entry at Milk Bar in the same center. Ask what changed for this bay before anyone treats January as real.",
        "sqft": "1,000 SF",
        "rent_monthly": 7500,
        "rent_label": "$7,500 / mo base, NNN unknown",
        "rent_note": "Base only.",
        "rent_all_in": False,
        "prior_use": "Winchell’s",
        "evidence_stage": "Hold · possession",
        "geography": "City of Los Angeles",
        "next_action": "Aidan Nussbaum needs a signed delivery date, the sign that actually comes with 7158, and the security work since the Milk Bar break-in.",
        "links": [
            link("listing", "Showcase · 7150 Melrose", "https://www.showcase.com/7150-melrose-ave-los-angeles-ca-90046/41777564/"),
            link("other", "Winchell’s hours, still published", "https://locations.winchells.com/california/los-angeles/7158-melrose-ave/"),
            link("news", "CBS · Melrose break-ins", "https://www.cbsnews.com/losangeles/news/melrose-avenue-businesses-vandalized-suspect-in-custody/"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=7158%20Melrose%20Ave%2C%20Los%20Angeles%2C%20CA%2090046"),
        ],
        "broker": broker(
            "Aidan Nussbaum",
            "",
            "",
            "818-267-7555",
            "Not contacted yet",
            "",
            "What is the signed delivery date of the 7158 bay, and which sign, equipment, parking, and NNN belong to it?",
            "",
        ),
        "checks": [
            chk("Tenant has actually surrendered", "blocked", "Winchell’s website still lists operating hours."),
            chk("January availability in writing", "open", "Claimed, not signed."),
            chk("Pole sign allocated to this bay", "open", "Center signage is not automatically the end unit’s sign."),
            chk("Security since the center break-in", "concern", "Milk Bar, same center, forced entry reported. Ask what the owner changed."),
        ],
    },
    {
        "id": "8801-santa-monica-blvd",
        "property_id": "",
        "address": "8801 Santa Monica Blvd",
        "unit": "Corner",
        "city": "West Hollywood",
        "neighborhood": "West Hollywood",
        "zip": "90069",
        "tier": "board",
        "status": "hold",
        "rank": None,
        "headline": "Two neighbors already blamed the foot traffic.",
        "summary": "The corner has glass and a former café, about 1,700 square feet. CityFeet’s newer price is $7,735 base plus NNN. An older brochure implied about $11,050 including approximate NNN. Kale Me Crazy closed in 2024 after roughly 16 months. Next door, Hollywood Burger’s account was the same: not enough people. The corner also has no hood.",
        "watchouts": "Hold the tour. Two operators on one block outweigh a broker’s “prime corner.” The 600 square foot bay at 807 Palm is a different door. Drip & Dolce later opened in the Hollywood Burger space. That does not repair Kale’s sales.",
        "sqft": "1,700 SF",
        "rent_monthly": 7735,
        "rent_label": "$7,735 / mo base plus NNN",
        "rent_note": "Portal price. Older marketing was higher. Not reconciled.",
        "rent_all_in": False,
        "prior_use": "Kale Me Crazy",
        "evidence_stage": "Hold · weak predecessor traffic",
        "geography": "West Hollywood",
        "next_action": "Only reopen if a written all-in price and a daytime count beat what Kale and Hollywood Burger reported.",
        "links": [
            link("listing", "CityFeet · 8801–8807", "https://www.cityfeet.com/cont/listing/8801-8807-santa-monica-blvd-west-hollywood-ca-90069/cs35604401"),
            link("flyer", "Older brochure (PDF)", "https://images1.showcase.com/d2/2TYY9gIVdrcz7ZRjmdYnI2qBrtqMCprOUGCLinQYeBs/document.pdf"),
            link("news", "WEHO TIMES · Kale Me Crazy", "https://wehotimes.com/kale-me-crazy-closes-in-west-hollywood-after-16-months/"),
            link("news", "Hollywood Burger closure", "https://wehoonline.com/hollywood-burger-closes-days-earlier-announced/"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=8801%20Santa%20Monica%20Blvd%2C%20West%20Hollywood%2C%20CA%2090069"),
        ],
        "broker": None,
        "checks": [
            chk("Foot traffic", "concern", "Kale Me Crazy, about 16 months. Hollywood Burger next door cited weak foot traffic."),
            chk("Hood", "blocked", "Corner kitchen expressly has no hood. Cold concept until engineering says otherwise."),
            chk("Which rent is current", "concern", "$7,735 base on the portal versus an older all-in implication near $11,050."),
            chk("Not the Palm Avenue bay", "clear", "807 N Palm is a different, smaller door."),
        ],
    },
    {
        "id": "8576-santa-monica-blvd",
        "property_id": "A-95ef739d25a",
        "address": "8576 Santa Monica Blvd",
        "unit": "",
        "city": "West Hollywood",
        "neighborhood": "West Hollywood",
        "zip": "90069",
        "tier": "board",
        "status": "hold",
        "rank": None,
        "headline": "Ready Fit Go still posts hours.",
        "summary": "Street-facing grab-and-go space with garage parking and a glass front, about 1,468 square feet. The brochure is up. The operator’s site still lists store hours, so this is not an empty door yet.",
        "watchouts": "Ask for possession, a full occupancy-cost estimate, and whether the landlord is offering a direct lease. No rent figure is trusted until then.",
        "sqft": "1,468 SF",
        "rent_monthly": None,
        "rent_label": "Rent not published",
        "rent_note": "Do not invent one from the brochure photos.",
        "rent_all_in": False,
        "prior_use": "Ready Fit Go",
        "evidence_stage": "Address-specific source logged",
        "geography": "West Hollywood",
        "next_action": "Carly Geller: is 8576 still trading, and what is the all-in number if it is actually coming back?",
        "links": [
            link("flyer", "Jay Luchs brochure (PDF)", "https://jayluchs.com/sites/default/files/8576-8594_santa_monica_blvd_brochure_v2.pdf"),
            link("other", "Ready Fit Go hours", "https://readyfitgo.com/opening-hours"),
            link("news", "WEHO TIMES · opening", "https://wehotimes.com/ready-fit-go-healthy-meals-opens-in-west-hollywood/"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=8576%20Santa%20Monica%20Blvd%2C%20West%20Hollywood%2C%20CA%2090069"),
        ],
        "broker": broker(
            "Carly Geller",
            "Newmark",
            "carly.geller@nmrk.com",
            "310-593-0760",
            "Not contacted yet",
            "",
            "Is 8576 still trading, and is the landlord offering a direct lease? Send possession and a full occupancy-cost estimate.",
            "",
        ),
        "checks": [
            chk("Vacant", "blocked", "Operator site still publishes hours."),
            chk("Glass and the boulevard", "clear", "Brochure shows street frontage and garage. Still confirm the door if it ever frees up."),
            chk("Rent", "open", "Not in the materials we trust."),
            chk("Reheating", "open", "Grab-and-go predecessor. Permitted hot holding unverified."),
        ],
    },
    {
        "id": "9303-w-pico-blvd",
        "property_id": "",
        "address": "9303 W Pico Blvd",
        "unit": "Parking-court bay",
        "city": "Los Angeles",
        "neighborhood": "Pico–Robertson",
        "zip": "90035",
        "tier": "board",
        "status": "pass",
        "rank": None,
        "headline": "The cheap rent is behind another tenant.",
        "summary": "About 800 square feet at $5,080 including 2026 estimated NNN. The floor plan and the broker cover put the bay inside the parking court. A different tenant holds the Pico sidewalk. Low rent does not fix a hidden door.",
        "watchouts": "Reopen only if someone can stand on Pico and see this door, and then count arrivals. Older reporting of burglaries on nearby blocks is extra work, not the reason to pass. The reason to pass is visibility.",
        "sqft": "800 SF",
        "rent_monthly": 5080,
        "rent_label": "$5,080 / mo including estimated NNN",
        "rent_note": "Estimated. Irrelevant until the door is visible from Pico.",
        "rent_all_in": False,
        "prior_use": "Interior bay",
        "evidence_stage": "Hold · likely reject",
        "geography": "City of Los Angeles",
        "next_action": "Leave it. Visibility already failed.",
        "links": [
            link("flyer", "Brochure (PDF)", "https://images1.showcase.com/d2/XZ4JGcI8gc1znZbYNQO2R8j2RMs2mQ2V6piv6zYuH9w/document.pdf"),
            link("news", "ABC7 · nearby burglaries, 2023", "https://abc7.com/post/pico-roberston-burglaries-kosher-restaurants-lapd-investigation/13674497/"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=9303%20W%20Pico%20Blvd%2C%20Los%20Angeles%2C%20CA"),
        ],
        "broker": broker(
            "Adam Funk",
            "",
            "afunk@cagre.com",
            "310-666-0124",
            "Not contacted · passed on visibility",
            "",
            "Only if reopened: sightlines from Pico, and the rent in writing.",
            "",
        ),
        "checks": [
            chk("Visible from the sidewalk we care about", "blocked", "Plan puts the bay in the parking court. Another tenant has the Pico edge."),
            chk("Rent", "clear", "Low, and not the point."),
        ],
    },
    {
        "id": "435-n-fairfax-ave",
        "property_id": "A-3c328c30412",
        "address": "435 N Fairfax Ave",
        "unit": "",
        "city": "Los Angeles",
        "neighborhood": "Fairfax",
        "zip": "90036",
        "tier": "board",
        "status": "pass",
        "rank": None,
        "headline": "Pars Grill is cooking here.",
        "summary": "A direct-vacancy ad at $9,270 base plus NNN, about 1,900 square feet plus a mezzanine. Pars Grill lists this address, and a November dining report still had them open. It is a Persian neighbor for the corridor map, not an empty KUKU door.",
        "watchouts": "Exclude unless a landlord writes down a future handover. Do not tour a working restaurant off a stale ad.",
        "sqft": "1,900 SF plus 400 SF mezzanine",
        "rent_monthly": 9270,
        "rent_label": "$9,270 / mo base plus NNN",
        "rent_note": "Asking rent on an ad that conflicts with an operating restaurant.",
        "rent_all_in": False,
        "prior_use": "Pars Grill, operating",
        "evidence_stage": "Address-specific listing reviewed",
        "geography": "City of Los Angeles",
        "next_action": "None, unless a landlord documents a handover.",
        "links": [
            link("listing", "CommercialCafe ad", "https://www.commercialcafe.com/commercial-property/us/ca/los-angeles/435-n-fairfax-ave/"),
            link("listing", "CAG listing", "https://cag-re.com/for-lease/4071/435-n-fairfax-ave"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=435%20N%20Fairfax%20Ave%2C%20Los%20Angeles%2C%20CA%2090036"),
        ],
        "broker": None,
        "checks": [
            chk("Vacant", "blocked", "Pars Grill operates at this address. The ad is not a vacancy."),
            chk("Use on the corridor map", "clear", "Useful as a Persian neighbor, not as a site."),
        ],
    },
    {
        "id": "8543-santa-monica-blvd",
        "property_id": "WATCH-8543-SANTA-MONICA",
        "address": "8543 Santa Monica Blvd",
        "unit": "Former Queen Violet",
        "city": "West Hollywood",
        "neighborhood": "West Hollywood",
        "zip": "90069",
        "tier": "board",
        "status": "pass",
        "rank": None,
        "headline": "Last rent was already over the ceiling.",
        "summary": "Queen Violet’s last advertised deal was about $13,000 a month all-in, plus an asset ask that has been published at both $178,000 and $255,000. Roughly 1,300 square feet inside and a courtyard of a similar size. Screened out on price. The operator announced a move to Beverly Boulevard as BKK Table.",
        "watchouts": "Reopen only if a fresh written price, including charges, lands inside the ceiling. The old flyer is not that price.",
        "sqft": "About 1,300 SF plus courtyard",
        "rent_monthly": 13000,
        "rent_label": "$13,000 / mo all-in, last advertised",
        "rent_note": "Historical. Current quote unknown. Asset ask was $178,000 on one flyer and $255,000 in earlier press.",
        "rent_all_in": True,
        "prior_use": "Queen Violet",
        "evidence_stage": "Screened out at last advertised rent",
        "geography": "West Hollywood",
        "next_action": "Leave it unless a new number shows up under $11,000 all-in.",
        "links": [
            link("flyer", "Last flyer (PDF)", "https://www.bizbuysell.com/shared/listings/233/2332186/bab17973-1a67-4a6e-9b53-6127fade0cbb.pdf"),
            link("news", "WEHO TIMES · closing", "https://wehotimes.com/queen-violet-restaurant-is-closing-in-west-hollywood-after-five-years/"),
            link("other", "Queen Violet site", "https://www.queenvioletweho.com/"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=8543%20Santa%20Monica%20Blvd%2C%20West%20Hollywood%2C%20CA%2090069"),
        ],
        "broker": None,
        "checks": [
            chk("Inside the rent ceiling", "blocked", "Last all-in number was $13,000, before the asset price."),
            chk("Courtyard is not the requirement", "clear", "A garden is no longer part of the search. The rent is the reject."),
        ],
    },
    {
        "id": "3417-w-6th-st",
        "property_id": "A-7a3a9634190",
        "address": "3417–3429 W 6th St",
        "unit": "",
        "city": "Los Angeles",
        "neighborhood": "Koreatown",
        "zip": "90020",
        "tier": "board",
        "status": "pass",
        "rank": None,
        "headline": "Pretty frontage. Rent is the reject.",
        "summary": "Multi-hood Korean barbecue with a street-front patio across from Chapman Plaza. About 2,700 square feet at $17,800 modified gross plus water, and key money. The old Smashburger transfer on this stretch closed in May. The face of the block is good. The number is not.",
        "watchouts": "Kept on the board so nobody reopens it off the patio photo.",
        "sqft": "2,700 SF",
        "rent_monthly": 17800,
        "rent_label": "$17,800 / mo modified gross",
        "rent_note": "Plus about $1,000 water and key money. Far above the ceiling.",
        "rent_all_in": False,
        "prior_use": "Korean barbecue · earlier Smashburger transfer closed",
        "evidence_stage": "Address-specific source logged",
        "geography": "City of Los Angeles",
        "next_action": "None.",
        "links": [
            link("listing", "Showcase listing", "https://www.showcase.com/3417-3429-w-6th-st-los-angeles-ca-90020/43028406/"),
            link("map", "Open in Maps", "https://www.google.com/maps/search/?api=1&query=3417%20W%206th%20St%2C%20Los%20Angeles%2C%20CA%2090020"),
        ],
        "broker": None,
        "checks": [
            chk("Inside the rent ceiling", "blocked", "$17,800 before water and key money."),
            chk("Visibility", "clear", "Street-front patio. The rent still fails."),
        ],
    },
    {
        "id": "weho-pizza-transfer",
        "property_id": "",
        "address": "Santa Monica Blvd pizzeria",
        "unit": "Address withheld",
        "city": "West Hollywood",
        "neighborhood": "West Hollywood",
        "zip": "",
        "tier": "board",
        "status": "hold",
        "rank": None,
        "headline": "Turnkey ad. No door yet.",
        "summary": "A public transfer ad offers a West Hollywood pizzeria at about $6,532 a month including stated NNN, plus $195,000 for the assets, on 950 square feet. The address is withheld. Through October 2028, that asset price is about $8,864 a month before financing. No value is assumed for the liquor license. KUKU does not need the bar.",
        "watchouts": "Cannot verify the door, the block, or the security. Hold until the seller will say whether a fresh term or an assignable option exists, and whether the price moves for a buyer with no use for the license.",
        "sqft": "950 SF advertised",
        "rent_monthly": 6532,
        "rent_label": "$6,532 / mo including stated NNN",
        "rent_note": "Plus a $195,000 asset ask. The rent alone is not the deal.",
        "rent_all_in": False,
        "prior_use": "Pizzeria, operating transfer",
        "evidence_stage": "Hold · exact address withheld",
        "geography": "West Hollywood · seller-reported",
        "next_action": "No confidential disclosure until term and price are worth a conversation.",
        "links": [
            link("listing", "BizQuest transfer ad", "https://www.bizquest.com/real-estate-for-lease/turnkey-weho-pizza-restaurant-with-abc-ideal-second-location/BW2570178/"),
            link("news", "WEHO TIMES · mystery pizza", "https://wehotimes.com/mystery-pizza-restaurant-for-sale-on-santa-monica-boulevard-in-west-hollywood/"),
        ],
        "broker": broker(
            "Listing ad 2570178",
            "",
            "",
            "",
            "Not contacted",
            "",
            "Before any address is shared: is the price negotiable without the alcohol license, and is there a fresh term?",
            "",
        ),
        "checks": [
            chk("We know the door", "blocked", "Address withheld. No block check is possible."),
            chk("Asset price", "concern", "$195,000 over a short remaining term dominates the rent."),
            chk("Liquor license", "clear", "Not useful to KUKU. Do not pay for it."),
        ],
    },
]

LOG = [
    {
        "at": "2026-11-21T18:00:00Z",
        "listing_id": "",
        "body": "Search opened. 1,233 source records became 851 address groups. 655 unambiguous Los Angeles and West Hollywood addresses. 483 listing pages opened, including ones already off the market.",
    },
    {
        "at": "2026-11-22T22:00:00Z",
        "listing_id": "",
        "body": "Three finalists rechecked. Three new watches logged: the Melrose transfer, the Western permit, and the Employees Only closure.",
    },
    {
        "at": "2026-11-23T16:30:00Z",
        "listing_id": "",
        "body": "Artin sent six notes from artin@kukucafe.com. Four to listing brokers. Two asked for a leasing introduction.",
    },
    {
        "at": "2026-11-23T21:50:00Z",
        "listing_id": "3150-wilshire-blvd-112",
        "body": "Johnny Choi replied on Suite 112. He asked for a business plan, a construction budget, the menu, and guarantor financials. Financials stay back until the space is a fit.",
    },
    {
        "at": "2026-11-23T23:30:00Z",
        "listing_id": "3300-w-6th-st-unit-4",
        "body": "New Koreatown counter logged at 3300 W 6th, Unit 4. About $8,862 a month and $88,000 for the assets. On hold until the door, the reheating rights, and possession are real. Do not walk in.",
    },
    {
        "at": "2026-11-23T23:40:00Z",
        "listing_id": "8543-santa-monica-blvd",
        "body": "Queen Violet stayed screened out at the last advertised $13,000. The old Smashburger transfer at 3417 W 6th is closed and over the ceiling.",
    },
]


def slugify(address):
    text = address.lower().replace("–", " ").replace("—", " ").replace("#", " ")
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    return (text[:72] or "site")


def clean_url(value):
    value = (value or "").strip()
    if not value.startswith("http://") and not value.startswith("https://"):
        return ""
    return value.split()[0].strip(".,);")


def parse_monthly(price):
    if not price:
        return None
    low = price.lower()
    if any(token in low for token in ("/sf", "per sf", "usd/sf", "sf/yr", "sqft")):
        return None
    if not any(token in low for token in ("/mo", "per month", "monthly", "usd/mo", "a month")):
        return None
    match = re.search(r"([0-9]{1,3}(?:,[0-9]{3})+|[0-9]+(?:\.[0-9]+)?)", price)
    if not match:
        return None
    number = float(match.group(1).replace(",", ""))
    if number < 400 or number > 200000:
        return None
    return int(round(number))


def stage_status(stage):
    stage = stage or ""
    if stage.startswith("Off-market"):
        return "off_market"
    if stage.startswith("Directory"):
        return "directory"
    if stage.startswith("Page unavailable"):
        return "unavailable"
    if stage.startswith("Address-specific source"):
        return "logged"
    return "reviewed"


def kind_for(url):
    low = url.lower()
    host = urlparse(url).netloc.lower()
    if "google.com/maps" in low or "maps.google" in host:
        return "map", "Open in Maps"
    if low.endswith(".pdf") or "/document.pdf" in low or "brochure" in low:
        return "flyer", "Flyer or brochure"
    if any(token in low for token in ("/listing", "loopnet.com", "showcase.com", "cityfeet.com", "crexi.com", "commercialcafe.com")):
        return "listing", "Listing page"
    label = host.replace("www.", "")[:48] or "Source"
    return "other", label


def main():
    with CSV.open(newline="", encoding="utf-8-sig") as handle:
        rows = list(csv.DictReader(handle))

    featured_ids = {item["property_id"] for item in FEATURED if item.get("property_id")}
    used = {item["id"] for item in FEATURED}
    listings = []

    for item in FEATURED:
        listings.append(item)

    for row in rows:
        pid = (row.get("Property ID") or "").strip()
        if pid in featured_ids:
            continue
        address = (row.get("Address") or "").strip() or "Address withheld"
        base = slugify(address if address != "Address withheld" else pid or "site")
        slug = base
        n = 2
        while slug in used:
            slug = f"{base}-{n}"
            n += 1
        used.add(slug)
        source = clean_url(row.get("Property source") or "")
        extras = []
        blob = row.get("Other property URLs") or ""
        for piece in re.split(r"\s+", blob):
            url = clean_url(piece)
            if url and url not in extras and url != source:
                extras.append(url)
        links = []
        if source:
            kind, label = kind_for(source)
            if (row.get("Evidence stage") or "").startswith("Directory"):
                kind, label = "other", "Directory card"
            elif (row.get("Evidence stage") or "").startswith("Off-market"):
                label = "Listing page · off market"
            links.append({"kind": kind, "label": label, "url": source})
        for url in extras[:4]:
            kind, label = kind_for(url)
            links.append({"kind": kind, "label": label, "url": url})
        price = (row.get("Listing price, exact basis varies") or "").strip()
        listings.append(
            {
                "id": slug,
                "property_id": pid,
                "address": address,
                "unit": "",
                "city": (row.get("Postal city") or "").strip(),
                "neighborhood": (row.get("Neighborhood label") or "").strip() or (row.get("Postal city") or "").strip() or "Los Angeles",
                "zip": (row.get("ZIP") or "").strip(),
                "tier": "archive",
                "status": stage_status(row.get("Evidence stage") or ""),
                "rank": None,
                "headline": "",
                "summary": (row.get("Listing details") or "").strip()[:700],
                "watchouts": "",
                "sqft": (row.get("Size as advertised") or "").strip()[:80],
                "rent_monthly": parse_monthly(price),
                "rent_label": price[:120],
                "rent_note": "",
                "rent_all_in": False,
                "prior_use": "",
                "evidence_stage": (row.get("Evidence stage") or "").strip(),
                "geography": (row.get("Geography") or "").strip(),
                "next_action": (row.get("Next action") or "").strip()[:400],
                "links": links,
                "broker": None,
                "checks": [],
            }
        )

    payload = {"listings": listings, "log": LOG}
    OUT.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
    from collections import Counter

    tiers = Counter(item["tier"] for item in listings)
    print(f"wrote {OUT} listings={len(listings)} tiers={dict(tiers)} bytes={OUT.stat().st_size}")


if __name__ == "__main__":
    main()
