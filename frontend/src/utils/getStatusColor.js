export function getstatusColor(status){
    switch (status) {
      case "Available":
        return "status-available";

      case "Assigned":
        return "status-assigned";

      case "Repair":
        return "status-repair";

      case "Retired":
        return "status-retired";
    }
}