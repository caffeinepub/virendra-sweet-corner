import Map "mo:core/Map";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type ContactMessage = {
    id : Nat;
    name : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactMessage {
    public func compare(c1 : ContactMessage, c2 : ContactMessage) : Order.Order {
      Nat.compare(c1.id, c2.id);
    };
  };

  let contactMessages = Map.empty<Nat, ContactMessage>();

  var nextId = 0;

  /// Submit a new contact message.
  public shared ({ caller }) func submitMessage(name : Text, phone : Text, message : Text) : async () {
    let contactMessage : ContactMessage = {
      id = nextId;
      name;
      phone;
      message;
      timestamp = Time.now();
    };
    contactMessages.add(nextId, contactMessage);
    nextId += 1;
  };

  /// Get a message by id.
  public query ({ caller }) func getMessage(id : Nat) : async ContactMessage {
    switch (contactMessages.get(id)) {
      case (null) { Runtime.trap("Id does not exist") };
      case (?message) { message };
    };
  };

  /// Clear all contact messages (admin action)
  public shared ({ caller }) func clearMessages() : async () {
    contactMessages.clear();
  };

  /// Get all contact messages (admin view).
  public query ({ caller }) func getAllMessages() : async [ContactMessage] {
    contactMessages.values().toArray().sort();
  };
};
