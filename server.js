/**
 * This is the main Node.js server script for your project
 * Check out the two endpoints this back-end API provides in fastify.get and fastify.post below
 */
const http = require('http');
const cors = require('cors');

const express = require('express');
const app = express();
app.use(cors());          // enable CORS
app.use(express.json());  
const server = http.createServer(app);

server.listen(3000);


app.get('/advisory-status', (req, res) => {
    
    const elevatorData = {
      "?xml": {
        "@version": "1.0",
        "@encoding": "utf-8"
      },
      "root": {
        "@id": "1",
        "uri": {
          "#cdata-section": "https://api.bart.gov/api/bsa.aspx?cmd=elev&json=y"
        },
        "date": "11/20/2017",
        "time": "11:51:20 AM PST",
        "elevators":{
          "elevator": [
            {
                "name": "12th St. Oakland City Center",
                "abbr": "12TH",
                "location": {
                    "#cdata-section": "Street - Ogawa Plaza - Bi-Directional Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Street - Ogawa Plaza - Bi-Directional Direction. Test data generation is an important part of software testing and is a labour-intensive activity."
                },
                "eetype": {
                    "#cdata-section": "Street"
                },
                "eedirection": {
                    "#cdata-section": "Bi-Directional"
                },
                "serviceto": {
                    "#cdata-section": "Ogawa Plaza"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "07/16/2024",
                "reason": "Repair",
                "latitude": "37.8046067",
                "longitude": "-122.2713002"
            },
            {
                "name": "19th St. Oakland",
                "abbr": "19TH",
                "location": {
                    "#cdata-section": "Platform - 20th St & Broadway - Up Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Platform - 20th St & Broadway - Up Direction"
                },
                "eetype": {
                    "#cdata-section": "Platform"
                },
                "eedirection": {
                    "#cdata-section": "Up"
                },
                "serviceto": {
                    "#cdata-section": "20th St & Broadway"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "07/19/2024",
                "reason": "Repair.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing.",
                "latitude": "37.80856828",
                "longitude": "-122.2685321"
            },
            {
                "name": "Civic Center/UN Plaza",
                "abbr": "CIVC",
                "location": {
                    "#cdata-section": "Platform - 7th & Market St - Up Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Platform - 7th & Market St - Up Direction"
                },
                "eetype": {
                    "#cdata-section": "Platform"
                },
                "eedirection": {
                    "#cdata-section": "Up"
                },
                "serviceto": {
                    "#cdata-section": "7th & Market St"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "12/31/2024",
                "reason": "Modernization",
                "latitude": "37.77987477",
                "longitude": "-122.4132605"
            },
            {
                "name": "Embarcadero",
                "abbr": "EMBR",
                "location": {
                    "#cdata-section": "Platform - Drumm & Market St - Up Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Platform - Drumm & Market St - Up Direction"
                },
                "eetype": {
                    "#cdata-section": "Platform"
                },
                "eedirection": {
                    "#cdata-section": "Up"
                },
                "serviceto": {
                    "#cdata-section": "Drumm & Market St"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "11/11/2024",
                "reason": "Modernization. Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing.",
                "latitude": "37.79321638",
                "longitude": "-122.3964072"
            },
            {
                "name": "Embarcadero",
                "abbr": "EMBR",
                "location": {
                    "#cdata-section": "Street - Davis & Market St - Up Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Street - Davis & Market St - Up Direction"
                },
                "eetype": {
                    "#cdata-section": "Street"
                },
                "eedirection": {
                    "#cdata-section": "Up"
                },
                "serviceto": {
                    "#cdata-section": "Davis & Market St"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "02/28/2025",
                "reason": "Modernization. Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing.",
                "latitude": "37.79280195",
                "longitude": "-122.3971347"
            },
            {
                "name": "Embarcadero",
                "abbr": "EMBR",
                "location": {
                    "#cdata-section": "Street - Pine & Market St - Up Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Street - Pine & Market St - Up Direction"
                },
                "eetype": {
                    "#cdata-section": "Street"
                },
                "eedirection": {
                    "#cdata-section": "Up"
                },
                "serviceto": {
                    "#cdata-section": "Pine & Market St"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "03/14/2025",
                "reason": "Modernization",
                "latitude": "37.79229461",
                "longitude": "-122.3977818"
            },
            {
                "name": "Milpitas",
                "abbr": "MLPT",
                "location": {
                    "#cdata-section": "Platform - E Capital Ave - Up Direction Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Platform - E Capital Ave - Up Direction Direction"
                },
                "eetype": {
                    "#cdata-section": "Platform"
                },
                "eedirection": {
                    "#cdata-section": "Up Direction"
                },
                "serviceto": {
                    "#cdata-section": "E Capital Ave"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "07/16/2024",
                "reason": "Repair",
                "latitude": "37.409901",
                "longitude": "-121.890719"
            },
            {
                "name": "Montgomery St.",
                "abbr": "MONT",
                "location": {
                    "#cdata-section": "Street - Sansome & Sutter St - Up Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Street - Sansome & Sutter St - Up Direction"
                },
                "eetype": {
                    "#cdata-section": "Street"
                },
                "eedirection": {
                    "#cdata-section": "Up"
                },
                "serviceto": {
                    "#cdata-section": "Sansome & Sutter St"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "01/31/2025",
                "reason": "Modernization. Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing.",
                "latitude": "37.79043873",
                "longitude": "-122.4007436"
            },
            {
                "name": "Montgomery St.",
                "abbr": "MONT",
                "location": {
                    "#cdata-section": "Platform - Sutter & Market St - Down Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Platform - Sutter & Market St - Down Direction"
                },
                "eetype": {
                    "#cdata-section": "Platform"
                },
                "eedirection": {
                    "#cdata-section": "Down"
                },
                "serviceto": {
                    "#cdata-section": "Sutter & Market St"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "10/08/2024",
                "reason": "Modernization",
                "latitude": "37.7897171",
                "longitude": "-122.4008811"
            },
            {
                "name": "Montgomery St.",
                "abbr": "MONT",
                "location": {
                    "#cdata-section": "Street - 2nd & Market St - Up Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Street - 2nd & Market St - Up Direction"
                },
                "eetype": {
                    "#cdata-section": "Street"
                },
                "eedirection": {
                    "#cdata-section": "Up"
                },
                "serviceto": {
                    "#cdata-section": "2nd & Market St"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "12/16/2024",
                "reason": "Modernization",
                "latitude": "37.78944296",
                "longitude": "-122.4010209"
            },
            {
                "name": "Powell St.",
                "abbr": "POWL",
                "location": {
                    "#cdata-section": "Platform - Hallidie Plaza - Down Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Platform - Hallidie Plaza - Down Direction"
                },
                "eetype": {
                    "#cdata-section": "Platform"
                },
                "eedirection": {
                    "#cdata-section": "Down"
                },
                "serviceto": {
                    "#cdata-section": "Hallidie Plaza"
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "02/10/2025",
                "reason": "Modernization",
                "latitude": "37.78438946",
                "longitude": "-122.4076199"
            },
            {
                "name": "Warm Springs/South Fremont",
                "abbr": "WARM",
                "location": {
                    "#cdata-section": "Street - Plaza/Lopes Ct. - Up Direction"
                },
                "patrondesc": {
                    "#cdata-section": "Street - Plaza/Lopes Ct. - Up Direction"
                },
                "eetype": {
                    "#cdata-section": "Street"
                },
                "eedirection": {
                    "#cdata-section": "Up"
                },
                "serviceto": {
                    "#cdata-section": "Plaza/Lopes Ct."
                },
                "downtime": "7/16/2024 1:15:37 AM",
                "equipmenttype": "ELEVATOR",
                "estuptime": "07/16/2024",
                "reason": "Repair",
                "latitude": "37.501814",
                "longitude": "-121.940343"
            }
        ]
        } ,
        "message": ""
      }
    };
    
    const serviceAdvisoryData = {
      "?xml": {
        "@version": "1.0",
        "@encoding": "utf-8"
      },
      "root": {
        "@id": "1",
        "uri": {
          "#cdata-section": "https://api.bart.gov/api/bsa.aspx?cmd=bsa&json=y"
        },
        "date": "06/26/2017",
        "time": "11:08:00 AM PDT",
        "bsa": [
          {
            "station": "BART",
            "type": "DELAY",
            "description": {
              "#cdata-section": "BART is running round-the-clock service during the labor day weekend bay bridge closure. More info at www.bart.gov or (510) 465-2278."
            },
            "sms_text": {
              "#cdata-section": "BART is running round-the-clock svc during labor day weekend bay bridge closure. More info at www.BART.gov or (510) 465-2278."
            },
            "posted": "Wed Aug 28 2013 10:44 PM PDT",
            "expires": "Thu Dec 31 2037 11:59 PM PST"
          },
          {
            "station": "BART",
            "type": "MAINTENANCE",
            "description": {
              "#cdata-section": "Elevator maintenance is scheduled at the Montgomery station from 10:00 PM to 4:00 AM.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "sms_text": {
              "#cdata-section": "Elevator maintenance scheduled at MONT station from 10:00 PM to 4:00 AM.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "posted": "Fri Jul 14 2023 09:00 AM PDT",
            "expires": "Sat Jul 15 2023 04:00 AM PDT"
          },
          {
            "station": "BART",
            "type": "ADVISORY",
            "description": {
              "#cdata-section": "There will be additional trains running for the holiday weekend. Check schedules online.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "sms_text": {
              "#cdata-section": "Additional trains running for holiday weekend. Check schedules online.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "posted": "Tue Jun 20 2023 06:00 AM PDT",
            "expires": "Mon Jun 26 2023 11:59 PM PDT"
          },
          {
            "station": "BART",
            "type": "DELAY",
            "description": {
              "#cdata-section": "Expect delays of up to 15 minutes due to track maintenance."
            },
            "sms_text": {
              "#cdata-section": "Expect delays of up to 15 mins due to track maintenance."
            },
            "posted": "Mon Jul 10 2023 05:30 AM PDT",
            "expires": "Mon Jul 10 2023 11:59 PM PDT"
          },
          {
            "station": "BART",
            "type": "ADVISORY",
            "description": {
              "#cdata-section": "Face masks are required on all BART trains and stations."
            },
            "sms_text": {
              "#cdata-section": "Face masks required on all BART trains and stations."
            },
            "posted": "Thu Jul 13 2023 08:00 AM PDT",
            "expires": "Sun Dec 31 2023 11:59 PM PST"
          },
          {
            "station": "BART",
            "type": "DELAY",
            "description": {
              "#cdata-section": "Service delay of 20 minutes due to an earlier equipment problem.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "sms_text": {
              "#cdata-section": "Service delay of 20 mins due to earlier equipment problem.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "posted": "Mon Jul 17 2023 07:00 AM PDT",
            "expires": "Mon Jul 17 2023 12:00 PM PDT"
          },
          {
            "station": "BART",
            "type": "MAINTENANCE",
            "description": {
              "#cdata-section": "Scheduled maintenance will be performed on the Fremont line from 11:00 PM to 4:00 AM."
            },
            "sms_text": {
              "#cdata-section": "Scheduled maintenance on Fremont line from 11:00 PM to 4:00 AM."
            },
            "posted": "Wed Jul 19 2023 10:00 AM PDT",
            "expires": "Thu Jul 20 2023 04:00 AM PDT"
          },
          {
            "station": "BART",
            "type": "ADVISORY",
            "description": {
              "#cdata-section": "Special event service will be provided for the upcoming sports event.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "sms_text": {
              "#cdata-section": "Special event svc for upcoming sports event.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "posted": "Thu Jul 20 2023 08:00 AM PDT",
            "expires": "Mon Jul 24 2023 11:59 PM PDT"
          },
          {
            "station": "BART",
            "type": "DELAY",
            "description": {
              "#cdata-section": "Expect delays of up to 10 minutes due to a medical emergency."
            },
            "sms_text": {
              "#cdata-section": "Expect delays of up to 10 mins due to medical emergency."
            },
            "posted": "Fri Jul 21 2023 09:30 AM PDT",
            "expires": "Fri Jul 21 2023 11:00 AM PDT"
          },
          {
            "station": "BART",
            "type": "MAINTENANCE",
            "description": {
              "#cdata-section": "Elevator maintenance at the Embarcadero station from 10:00 PM to 4:00 AM.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time. There is undeniable evidence that data preparation is a time-consuming phase of software testing."
            },
            "sms_text": {
              "#cdata-section": "Elevator maintenance at EMB station from 10:00 PM to 4:00 AM.Test data generation is an important part of software testing and is a labour-intensive activity. According to a study conducted by IBM in 2016, searching, managing, maintaining, and generating test data encompass 30%-60% of the testers' time.Data preparation is a time-consuming phase of software testing."
            },
            "posted": "Sat Jul 22 2023 08:00 AM PDT",
            "expires": "Sun Jul 23 2023 04:00 AM PDT"
          }
        ],
        "message": ""
      }
    };
    const randomChoice = Math.random();
  

    if (req.query.elevator_advisory && req.query.elevator_advisory == 'true') {
      const responseData = { ...elevatorData };
      if (randomChoice < 0.33) { // sending 1 advisory
        responseData.root.elevators.elevator = [elevatorData.root.elevators.elevator[0]];
      } else if (randomChoice < 0.66) { // sending  0 advisory
        delete responseData.root.elevators; // It is same as BART will respond for no elevator advisory
      }
      return res.status(200).json(responseData);
    }

    const responseData = { ...serviceAdvisoryData };
    if (randomChoice < 0.33) {// sending 1 advisory
      responseData.root.bsa = [serviceAdvisoryData.root.bsa[0]];
    } else if (randomChoice < 0.66) {// sending  0 advisory
      responseData.root.bsa = [  // It is same as BART will respond for no service advisory
        {
          "station": "",
          "description": {
            "#cdata-section": "No delays reported."
          },
          "sms_text": {
            "#cdata-section": "No delays reported."
          }
        }
      ];
    }

    return res.status(200).json(responseData);
  });
