import type { ServiceSlug } from "./content";

type Detail = {
  included: string[];
  situations: string[];
  emergency?: "collision" | "live-lane";
  arrange: string;
  reason: string;
  coverage: string;
  faq: [question: string, answer: string][];
  related: ServiceSlug[];
};

export const details: Record<ServiceSlug, Detail> = {
  "car-recovery": {
    included: ["Collection at an agreed pickup point", "Loading and transport suited to the car’s condition", "Handover at a garage, home or other agreed address"],
    situations: ["Your car won’t start or move", "The steering, wheels or brakes prevent normal driving", "A garage has asked you to bring in a car that can’t be driven"],
    arrange: "Tell us whether the car can roll and steer, and whether the keys are available.",
    reason: "We check the car’s condition and access before arranging collection so we can plan how to load it.",
    coverage: "We collect in Sheffield and nearby areas where we can attend. Share your pickup and drop-off postcodes when you call.",
    faq: [
      ["Can you recover a car from my driveway?", "Yes, where access allows. Tell us about slopes, gates or tight turns."],
      ["Can I pick the garage?", "Yes. Give us the address and check who will receive the car."],
      ["What if the wheels are locked?", "Tell us which wheels are affected so we can check how the car could be loaded."],
      ["Do you need the car keys?", "Keys can help with loading. If they’re missing, explain the situation when you call."],
      ["Can you collect from a car park?", "We can check. Share the level, height limit and exact parking space if you know them."],
      ["How much does car recovery cost?", "Call for a quote. The vehicle, access and journey all affect the job."],
    ],
    related: ["breakdown-recovery", "vehicle-towing", "accident-recovery"],
  },
  "breakdown-recovery": {
    included: ["A discussion about what happened and where the vehicle stopped", "Recovery where the vehicle can’t continue", "Transport to an agreed garage or address"],
    situations: ["The engine cuts out or loses power", "A warning or fault stops you continuing", "The vehicle won’t restart after you pull over"],
    emergency: "live-lane",
    arrange: "Share the road name, direction of travel and nearest junction or location pin if available.",
    reason: "We ask for the details that help locate your vehicle and decide whether recovery is the right next step.",
    coverage: "We take enquiries from Sheffield and nearby roads. Call with your exact location so we can confirm whether we can attend.",
    faq: [
      ["What if I don’t know what caused the breakdown?", "Describe what you noticed, such as a warning light or loss of power. You don’t need a diagnosis to call."],
      ["Do you carry out repairs?", "We focus on roadside assistance and recovery. If a repair is needed, we can discuss transport to a garage."],
      ["Can you help if I’ve broken down at home?", "Yes. Tell us if the vehicle is on a driveway, street or in a car park."],
      ["What details help you find me?", "A location pin, road name, direction and nearby junction or landmark can help."],
      ["Can you take the vehicle to my mechanic?", "Yes, where suitable. Confirm the address and arrangements with your mechanic."],
      ["Can I get a quote before you attend?", "Yes. Call with the vehicle details and the pickup and drop-off locations."],
    ],
    related: ["car-recovery", "jump-starts", "tyre-damage-assistance"],
  },
  "vehicle-towing": {
    included: ["Pickup and drop-off agreed before collection", "Loading checks based on the vehicle and available access", "Transport and handover at the agreed location"],
    situations: ["A vehicle needs moving between garages", "You need to relocate a vehicle that isn’t being driven", "A seller and buyer need to arrange collection and delivery"],
    arrange: "Tell us the vehicle’s make and model, whether it rolls and who will meet us at either end.",
    reason: "We plan the pickup and handover together, including any narrow access or restrictions at either address.",
    coverage: "We arrange towing in Sheffield and nearby areas. Ask about a longer journey if either address is further away.",
    faq: [
      ["Can you tow a car that still runs?", "Yes. Tell us why it needs transport and share both addresses."],
      ["Can you move a vehicle between garages?", "Yes, where suitable. Check both garages can provide access and accept the handover."],
      ["Do I need to be at the pickup?", "Tell us who can provide access and authorise collection. We’ll agree the arrangements before the job."],
      ["What if the vehicle is unusually low?", "Tell us about its ground clearance before booking so we can check loading options."],
      ["Can you collect a newly bought car?", "Ask us about collection. Share the seller’s location and who will be there for handover."],
      ["What do you need for a quote?", "Call with both postcodes, vehicle details and any access or loading restrictions."],
    ],
    related: ["car-recovery", "long-distance-recovery", "breakdown-recovery"],
  },
  "jump-starts": {
    included: ["A check of the vehicle details and symptoms", "Mobile jump-start assistance where suitable", "A discussion about recovery if the vehicle still won’t start"],
    situations: ["The starter clicks but the engine doesn’t turn over", "The vehicle has been parked for a long period", "You suspect the battery has discharged"],
    arrange: "Tell us the vehicle make, model and year, and what happens when you try to start it.",
    reason: "We ask about the symptoms and vehicle first so we can check whether a jump start is suitable.",
    coverage: "Ask about mobile jump starts in Sheffield and nearby areas. Include any car park height limit or gate access.",
    faq: [
      ["Does a jump start repair a faulty battery?", "A jump start may get the vehicle running. A garage can check the battery and charging system if the fault returns."],
      ["Can you come to my home or workplace?", "Yes, where we can reach the vehicle and there is room to work."],
      ["What if my car is a hybrid or electric vehicle?", "Give us the exact model first. The procedure depends on the vehicle and the fault."],
      ["What if the vehicle still won’t start?", "We can discuss recovery to a garage if roadside assistance doesn’t resolve the problem."],
      ["Can you attend an underground car park?", "Share the level, entry height and parking space so we can check access."],
      ["How do I get a jump-start quote?", "Call with your location and vehicle details so we can discuss the job."],
    ],
    related: ["breakdown-recovery", "car-recovery", "vehicle-towing"],
  },
  "tyre-damage-assistance": {
    included: ["A review of the damage and where the vehicle is stopped", "Help using a suitable spare wheel where possible", "Recovery to an agreed location if the vehicle can’t continue"],
    situations: ["You discover a flat tyre away from home", "A damaged wheel leaves the vehicle unable to move", "Your spare is missing or you can’t fit it where you’ve stopped"],
    emergency: "live-lane",
    arrange: "Tell us which wheel is affected and whether you have a suitable spare and the locking wheel nut key.",
    reason: "We check the condition, location and equipment you have before discussing spare-wheel assistance or recovery.",
    coverage: "We take enquiries in Sheffield and nearby areas. Share your exact location so we can check access and the recovery options.",
    faq: [
      ["Can you help me fit my spare wheel?", "We can discuss help where the spare is suitable and there is a safe place to work."],
      ["What if I don’t have a spare wheel?", "We can discuss recovery to a garage or another agreed location."],
      ["Can you help if the wheel is damaged too?", "Tell us about both the wheel and tyre. The condition helps us plan how to move the car."],
      ["Do you need the locking wheel nut key?", "Tell us if the car has locking wheel nuts and whether you can find the key."],
      ["What if the tyre failed on a motorway?", "If you’re in a live lane and can’t get to safety, call 999 first. Once you’re safe, contact us about recovery."],
      ["How do I get a quote?", "Call with the location, vehicle and details of the damaged wheel or tyre."],
    ],
    related: ["breakdown-recovery", "car-recovery", "vehicle-towing"],
  },
  "lost-car-keys-help": {
    included: ["A discussion about whether the vehicle can be moved", "Collection where access and loading allow", "Transport to a locksmith, dealer or other agreed address"],
    situations: ["The only key is lost or stolen", "A key no longer operates the vehicle and it needs moving", "A locksmith or dealer needs the vehicle brought to them"],
    arrange: "Tell us if the car is locked, which keys you have and whether the steering or parking brake can be released.",
    reason: "We ask about ownership, access and how the vehicle is parked before agreeing what recovery can do.",
    coverage: "We take enquiries in Sheffield and nearby areas. Share the pickup point and the address your locksmith or dealer gives you.",
    faq: [
      ["Do you cut or programme keys?", "This is a vehicle recovery service. Ask a locksmith or dealer about cutting and programming a replacement key."],
      ["Can you move the car if it’s locked?", "It depends on access and the vehicle. Tell us how it’s parked and whether it can roll or steer."],
      ["Can you take it to my dealer?", "Yes, where suitable. Check the dealer can accept the vehicle before booking."],
      ["Will I need proof I can authorise the move?", "Have proof of ownership or the owner’s authority ready when arranging collection."],
      ["What if the car is blocked in?", "Explain what is around the vehicle. Photos can help us check access if you can take them safely."],
      ["How do I get a recovery quote?", "Call with both locations, the vehicle details and what access you have without the key."],
    ],
    related: ["car-recovery", "vehicle-towing", "long-distance-recovery"],
  },
  "accident-recovery": {
    included: ["Collection after the scene is safe and release is confirmed where needed", "Loading planned around visible damage and vehicle access", "Transport to a repairer or other agreed address"],
    situations: ["Collision damage stops the vehicle being driven", "A damaged vehicle needs moving to a repairer", "You’ve been told the vehicle can be removed from the scene"],
    emergency: "collision",
    arrange: "Share the location and visible damage, and tell us if police or another authority still controls access.",
    reason: "We check damage and access first so the collection can be planned around the vehicle’s condition.",
    coverage: "We take accident recovery enquiries in Sheffield and nearby areas once the scene is safe. Call with the location and intended destination.",
    faq: [
      ["Who should I call first after a collision?", "Call 999 first if anyone is injured or there is immediate danger. Contact us about recovery once the scene is safe."],
      ["Can you collect while the police are at the scene?", "We can discuss recovery. Follow police instructions and tell us when the vehicle is cleared to move."],
      ["What if the wheels or steering are damaged?", "Describe the damage. It affects how the vehicle can be loaded and what equipment may be needed."],
      ["Can you take the car to my insurer’s repairer?", "Yes, where suitable. Confirm the address and handover with your insurer or repairer."],
      ["Do I need to send photos?", "Photos can help us understand the damage if you can take them safely."],
      ["How is the recovery quote arranged?", "Call with the location, visible damage, access and intended destination."],
    ],
    related: ["car-recovery", "vehicle-towing", "long-distance-recovery"],
  },
  "long-distance-recovery": {
    included: ["A review of the pickup and delivery locations", "Transport for the agreed journey", "Collection and handover arrangements at both ends"],
    situations: ["A breakdown leaves you far from home", "The vehicle needs taking to a specialist garage", "A purchase or move needs transport outside the local area"],
    arrange: "Give us both postcodes, the vehicle details and any timing or access restrictions at either address.",
    reason: "We plan the complete journey, including who will release and receive the vehicle, before confirming collection.",
    coverage: "Ask about longer journeys to or from Sheffield. We check the route and availability for each enquiry.",
    faq: [
      ["Can you bring a vehicle back to Sheffield?", "Ask us with both postcodes and the vehicle details so we can check the journey."],
      ["Can you deliver outside South Yorkshire?", "We consider longer journeys individually. Call with the delivery postcode to check availability."],
      ["Can you move a car that doesn’t run?", "Yes, where suitable. Tell us if the wheels roll, the steering works and keys are available."],
      ["Can I arrange collection in advance?", "Yes. Give us the preferred date and any restrictions at either address so we can check availability."],
      ["Who needs to be at delivery?", "Let us know who will accept the vehicle and any instructions for access or handover."],
      ["How do I get a long-distance quote?", "Call with both postcodes, the vehicle details and any loading or access issues."],
    ],
    related: ["vehicle-towing", "car-recovery", "breakdown-recovery"],
  },
};
