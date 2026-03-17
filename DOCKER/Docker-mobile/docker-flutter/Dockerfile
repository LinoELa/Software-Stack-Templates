FROM ghcr.io/cirruslabs/flutter:stable

WORKDIR /opt/src

COPY . .
RUN chmod +x entrypoint.sh

ENTRYPOINT ["./entrypoint.sh"]
CMD ["flutter", "test"]
