import json
import random
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from app.models import User, Passenger, Train, Booking

def seed_database(db: Session):
    # 1. Create Default User if not present
    user = db.query(User).filter(User.id == 1).first()
    if not user:
        user = User(
            id=1,
            name="Anand Kumar",
            email="anand.kumar@railsathi.ai",
            phone="+91 98765 43210"
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    # 2. Create Default Passengers if empty
    passengers_count = db.query(Passenger).count()
    if passengers_count == 0:
        sample_passengers = [
            Passenger(user_id=1, name="Anand Kumar", age=32, gender="Male", berth_preference="Lower", id_type="Aadhaar Card", id_number_masked="XXXX-XXXX-9812", is_default=True),
            Passenger(user_id=1, name="Priya Sharma", age=29, gender="Female", berth_preference="Middle", id_type="PAN Card", id_number_masked="ABCDE1234F", is_default=False),
            Passenger(user_id=1, name="Ramesh Kumar", age=63, gender="Male", berth_preference="Lower", id_type="Aadhaar Card", id_number_masked="XXXX-XXXX-4411", is_default=False),
            Passenger(user_id=1, name="Sunita Kumar", age=58, gender="Female", berth_preference="Lower", id_type="Aadhaar Card", id_number_masked="XXXX-XXXX-7722", is_default=False),
            Passenger(user_id=1, name="Aarav Kumar", age=8, gender="Male", berth_preference="No Preference", id_type="Birth Certificate", id_number_masked="REG-2018-99", is_default=False),
        ]
        for p in sample_passengers:
            db.add(p)
        db.commit()

    # 3. Seed at least 30 realistic Trains
    train_count = db.query(Train).count()
    if train_count < 30:
        db.query(Train).delete() # Refresh trains list for clean hackathon data
        
        trains_data = [
            # Chennai <-> Madurai / South Tamil Nadu
            {"number": "12635", "name": "Vaigai Superfast Express", "source": "Chennai", "source_code": "MS", "destination": "Madurai", "destination_code": "MDU", "dept": "13:50", "arr": "21:15", "dur": "7h 25m", "dist": 497, "fare": 520, "badge": "Best Choice", "rating": 4.8},
            {"number": "22671", "name": "Tejas Express", "source": "Chennai", "source_code": "MS", "destination": "Madurai", "destination_code": "MDU", "dept": "06:00", "arr": "12:15", "dur": "6h 15m", "dist": 497, "fare": 980, "badge": "Fastest", "rating": 4.9},
            {"number": "12637", "name": "Pandian Superfast Express", "source": "Chennai", "source_code": "MS", "destination": "Madurai", "destination_code": "MDU", "dept": "21:40", "arr": "05:35", "dur": "7h 55m", "dist": 497, "fare": 495, "badge": "Highest Tatkal Seats", "rating": 4.7},
            {"number": "12693", "name": "Pearl City Express", "source": "Chennai", "source_code": "MS", "destination": "Madurai", "destination_code": "MDU", "dept": "19:30", "arr": "03:45", "dur": "8h 15m", "dist": 497, "fare": 460, "badge": "Budget Choice", "rating": 4.5},
            {"number": "20665", "name": "Vande Bharat Express", "source": "Chennai", "source_code": "MS", "destination": "Madurai", "destination_code": "MDU", "dept": "05:50", "arr": "11:40", "dur": "5h 50m", "dist": 497, "fare": 1250, "badge": "Best Choice", "rating": 4.95},
            {"number": "12633", "name": "Kanyakumari Express", "source": "Chennai", "source_code": "MS", "destination": "Madurai", "destination_code": "MDU", "dept": "17:15", "arr": "01:25", "dur": "8h 10m", "dist": 497, "fare": 480, "badge": None, "rating": 4.4},
            {"number": "12631", "name": "Nellai Superfast Express", "source": "Chennai", "source_code": "MS", "destination": "Madurai", "destination_code": "MDU", "dept": "20:10", "arr": "04:30", "dur": "8h 20m", "dist": 497, "fare": 490, "badge": None, "rating": 4.6},
            {"number": "16353", "name": "Kacheguda Nagercoil Express", "source": "Chennai", "source_code": "MS", "destination": "Madurai", "destination_code": "MDU", "dept": "08:15", "arr": "16:45", "dur": "8h 30m", "dist": 497, "fare": 440, "badge": None, "rating": 4.2},
            
            # Chennai <-> Bangalore
            {"number": "12007", "name": "Shatabdi Express", "source": "Chennai", "source_code": "MAS", "destination": "Bangalore", "destination_code": "SBC", "dept": "06:00", "arr": "11:00", "dur": "5h 00m", "dist": 362, "fare": 970, "badge": "Best Choice", "rating": 4.85},
            {"number": "20607", "name": "Vande Bharat Express", "source": "Chennai", "source_code": "MAS", "destination": "Bangalore", "destination_code": "SBC", "dept": "05:50", "arr": "10:15", "dur": "4h 25m", "dist": 362, "fare": 1150, "badge": "Fastest", "rating": 4.9},
            {"number": "12639", "name": "Brindavan Express", "source": "Chennai", "source_code": "MAS", "destination": "Bangalore", "destination_code": "SBC", "dept": "07:40", "arr": "13:40", "dur": "6h 00m", "dist": 362, "fare": 380, "badge": "Budget Choice", "rating": 4.4},
            {"number": "12607", "name": "Lalbagh SF Express", "source": "Chennai", "source_code": "MAS", "destination": "Bangalore", "destination_code": "SBC", "dept": "15:30", "arr": "21:35", "dur": "6h 05m", "dist": 362, "fare": 385, "badge": "Highest Tatkal Seats", "rating": 4.5},
            {"number": "12657", "name": "Bangalore Mail", "source": "Chennai", "source_code": "MAS", "destination": "Bangalore", "destination_code": "SBC", "dept": "22:50", "arr": "04:30", "dur": "5h 40m", "dist": 362, "fare": 460, "badge": None, "rating": 4.6},
            {"number": "12609", "name": "Express Express", "source": "Chennai", "source_code": "MAS", "destination": "Bangalore", "destination_code": "SBC", "dept": "13:35", "arr": "20:00", "dur": "6h 25m", "dist": 362, "fare": 370, "badge": None, "rating": 4.1},

            # Delhi <-> Mumbai / Kolkata / Bangalore
            {"number": "12952", "name": "Mumbai Rajdhani Express", "source": "Delhi", "source_code": "NDLS", "destination": "Mumbai", "destination_code": "MMCT", "dept": "16:55", "arr": "08:35", "dur": "15h 40m", "dist": 1384, "fare": 2450, "badge": "Best Choice", "rating": 4.9},
            {"number": "12954", "name": "August Kranti Rajdhani", "source": "Delhi", "source_code": "NDLS", "destination": "Mumbai", "destination_code": "MMCT", "dept": "17:15", "arr": "10:05", "dur": "16h 50m", "dist": 1384, "fare": 2380, "badge": "Highest Tatkal Seats", "rating": 4.7},
            {"number": "12260", "name": "Sealdah Duronto Express", "source": "Delhi", "source_code": "NDLS", "destination": "Kolkata", "destination_code": "SDAH", "dept": "19:45", "arr": "12:30", "dur": "16h 45m", "dist": 1450, "fare": 2200, "badge": "Fastest", "rating": 4.8},
            {"number": "12302", "name": "Howrah Rajdhani Express", "source": "Delhi", "source_code": "NDLS", "destination": "Kolkata", "destination_code": "HWH", "dept": "16:50", "arr": "09:55", "dur": "17h 05m", "dist": 1447, "fare": 2510, "badge": "Best Choice", "rating": 4.9},
            {"number": "22692", "name": "Bengaluru Rajdhani", "source": "Delhi", "source_code": "NDLS", "destination": "Bangalore", "destination_code": "SBC", "dept": "20:45", "arr": "05:20", "dur": "32h 35m", "dist": 2365, "fare": 3400, "badge": "Best Choice", "rating": 4.8},
            {"number": "12626", "name": "Kerala Superfast Express", "source": "Delhi", "source_code": "NDLS", "destination": "Chennai", "destination_code": "MAS", "dept": "20:10", "arr": "04:45", "dur": "32h 35m", "dist": 2182, "fare": 1850, "badge": "Budget Choice", "rating": 4.4},

            # Mumbai <-> Goa / Pune / Hyderabad
            {"number": "22229", "name": "Vande Bharat Express", "source": "Mumbai", "source_code": "CSMT", "destination": "Goa", "destination_code": "MAO", "dept": "05:25", "arr": "13:10", "dur": "7h 45m", "dist": 580, "fare": 1450, "badge": "Best Choice", "rating": 4.95},
            {"number": "10103", "name": "Mandovi Express", "source": "Mumbai", "source_code": "CSMT", "destination": "Goa", "destination_code": "MAO", "dept": "07:10", "arr": "19:10", "dur": "12h 00m", "dist": 580, "fare": 480, "badge": "Budget Choice", "rating": 4.5},
            {"number": "12125", "name": "Pragati Superfast Express", "source": "Mumbai", "source_code": "CSMT", "destination": "Pune", "destination_code": "PUNE", "dept": "16:25", "arr": "19:50", "dur": "3h 25m", "dist": 192, "fare": 320, "badge": "Fastest", "rating": 4.6},
            {"number": "12701", "name": "Hussainsagar SF Express", "source": "Mumbai", "source_code": "CSMT", "destination": "Hyderabad", "destination_code": "HYB", "dept": "21:50", "arr": "12:05", "dur": "14h 15m", "dist": 790, "fare": 650, "badge": "Highest Tatkal Seats", "rating": 4.4},

            # Additional major trunk lines
            {"number": "12842", "name": "Coromandel Express", "source": "Chennai", "source_code": "MAS", "destination": "Kolkata", "destination_code": "HWH", "dept": "07:00", "arr": "11:55", "dur": "28h 55m", "dist": 1662, "fare": 1720, "badge": "Fastest", "rating": 4.6},
            {"number": "12622", "name": "Tamil Nadu Express", "source": "Delhi", "source_code": "NDLS", "destination": "Chennai", "destination_code": "MAS", "dept": "22:30", "arr": "06:15", "dur": "31h 45m", "dist": 2182, "fare": 1820, "badge": "Highest Tatkal Seats", "rating": 4.7},
            {"number": "12616", "name": "Grand Trunk Express", "source": "Delhi", "source_code": "NDLS", "destination": "Chennai", "destination_code": "MAS", "dept": "16:10", "arr": "04:30", "dur": "36h 20m", "dist": 2182, "fare": 1790, "badge": None, "rating": 4.3},
            {"number": "12673", "name": "Cheran Superfast Express", "source": "Chennai", "source_code": "MAS", "destination": "Coimbatore", "destination_code": "CBE", "dept": "22:00", "arr": "06:00", "dur": "8h 00m", "dist": 494, "fare": 510, "badge": "Best Choice", "rating": 4.8},
            {"number": "12671", "name": "Nilgiri Superfast Express", "source": "Chennai", "source_code": "MAS", "destination": "Coimbatore", "destination_code": "CBE", "dept": "21:05", "arr": "05:15", "dur": "8h 10m", "dist": 494, "fare": 500, "badge": "Highest Tatkal Seats", "rating": 4.7},
            {"number": "12618", "name": "Mangala Lakshadweep Express", "source": "Delhi", "source_code": "NZM", "destination": "Goa", "destination_code": "MAO", "dept": "05:40", "arr": "13:00", "dur": "31h 20m", "dist": 1900, "fare": 1650, "badge": None, "rating": 4.2},
            {"number": "12648", "name": "Kongu Superfast Express", "source": "Delhi", "source_code": "NZM", "destination": "Coimbatore", "destination_code": "CBE", "dept": "07:00", "arr": "23:15", "dur": "40h 15m", "dist": 2500, "fare": 1950, "badge": None, "rating": 4.1},
            {"number": "12028", "name": "Shatabdi Express", "source": "Bangalore", "source_code": "SBC", "destination": "Chennai", "destination_code": "MAS", "dept": "06:00", "arr": "11:00", "dur": "5h 00m", "dist": 362, "fare": 970, "badge": "Fastest", "rating": 4.85}
        ]

        for item in trains_data:
            # Generate realistic status dictionary per class
            status_dict = {
                "1A": f"AVAILABLE {random.randint(4, 12)}" if random.random() > 0.4 else f"WL {random.randint(1, 4)}",
                "2A": f"AVAILABLE {random.randint(8, 25)}" if random.random() > 0.3 else f"WL {random.randint(2, 10)}",
                "3A": f"AVAILABLE {random.randint(12, 45)}" if random.random() > 0.25 else f"WL {random.randint(5, 25)}",
                "SL": f"AVAILABLE {random.randint(20, 80)}" if random.random() > 0.2 else f"WL {random.randint(10, 45)}"
            }
            
            t = Train(
                number=item["number"],
                name=item["name"],
                source=item["source"],
                source_code=item["source_code"],
                destination=item["destination"],
                destination_code=item["destination_code"],
                departure_time=item["dept"],
                arrival_time=item["arr"],
                duration=item["dur"],
                distance_km=item["dist"],
                classes_available=json.dumps(["1A", "2A", "3A", "SL"]),
                availability_status=json.dumps(status_dict),
                tatkal_available=True,
                tatkal_quota_seats=random.randint(24, 60),
                base_fare=item["fare"],
                rating=item["rating"],
                punctuality_score=random.randint(85, 98),
                recommendation_badge=item["badge"]
            )
            db.add(t)
        db.commit()

    # 4. Seed at least 50 realistic Bookings
    booking_count = db.query(Booking).count()
    if booking_count < 50:
        db.query(Booking).delete() # Reset bookings table
        
        train_pool = db.query(Train).all()
        classes = ["1A", "2A", "3A", "SL"]
        statuses = ["CONFIRMED", "CONFIRMED", "CONFIRMED", "WL-04 (Auto Confirmation)", "RAC-08"]
        sample_names = ["Anand Kumar", "Priya Sharma", "Ramesh Kumar", "Sunita Kumar", "Venkatesh Iyer", "Kavitha R", "Suresh Raina", "Meena Swaminathan", "Rajesh Gupta", "Deepika Padukone"]

        for i in range(1, 53):
            tr = random.choice(train_pool)
            pnr_num = f"458{random.randint(1000000, 9999999)}"
            cls = random.choice(classes)
            st = random.choice(statuses)
            fare = tr.base_fare * (2.2 if cls == "1A" else 1.6 if cls == "2A" else 1.2 if cls == "3A" else 1.0)
            
            p_name = random.choice(sample_names)
            coach = f"{cls[0] if cls != 'SL' else 'S'}{random.randint(1, 6)}"
            seat = random.randint(1, 64)
            berth = random.choice(["Lower", "Middle", "Upper", "Side Lower", "Side Upper"])
            
            seat_info = [{
                "passenger_name": p_name,
                "age": random.randint(22, 65),
                "gender": random.choice(["Male", "Female"]),
                "coach": coach,
                "seat_number": seat,
                "berth_type": berth,
                "status": st
            }]
            
            pass_info = [{
                "name": p_name,
                "age": random.randint(22, 65),
                "gender": random.choice(["Male", "Female"]),
                "berth_preference": berth,
                "id_type": "Aadhaar Card"
            }]

            travel_dt = (datetime.now() - timedelta(days=random.randint(1, 90))).strftime("%Y-%m-%d")

            b = Booking(
                pnr=pnr_num,
                user_id=1,
                train_number=tr.number,
                train_name=tr.name,
                source=tr.source,
                destination=tr.destination,
                travel_date=travel_dt,
                travel_class=cls,
                quota="TQ" if random.random() > 0.3 else "GN",
                status=st,
                total_fare=round(fare, 2),
                seat_details=json.dumps(seat_info),
                passenger_data=json.dumps(pass_info)
            )
            db.add(b)
        db.commit()
