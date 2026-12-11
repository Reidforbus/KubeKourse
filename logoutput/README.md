# Log Output

A pair of programs that write a time stamped hash to a log file every 5 seconds and serve the file's contents at port 8002.

Also returns the number of pings listed in `logs/pings.txt` if present.

## Usage

### npm

You need to have npm installed.

To install the dependencies, run `npm ci`

Then, run the program with `node index.js`.

### Kubernetes

Use manifest files found in `./manifests` to run the app. Requires a persistent volume to be available.

You need to have port 80 exposed on the loadbalancer for the app to work.
