FROM denoland/deno:alpine-2.9.10

# src/build/pre.sh needs gnu wget; busybox's lacks the opts it uses
RUN apk --no-cache add ca-certificates wget

WORKDIR /deno-dir
COPY . .

# runs pre-build step which fetchs the latest basicconfig
RUN src/build/pre.sh
RUN ls -Fla

ENTRYPOINT ["deno"]

# This is only used while building, on fly.io
CMD ["run", "--allow-import", "--allow-net", "--allow-env", "--allow-read", "--allow-write", "src/server-deno.ts"]

# Run port process as a root privilege user. For say port 53
# USER root
