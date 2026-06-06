const grpc =
  require("@grpc/grpc-js");

const protoLoader =
  require("@grpc/proto-loader");

const packageDefinition =
  protoLoader.loadSync(
    "./proto/user.proto"
  );

const proto =
  grpc.loadPackageDefinition(
    packageDefinition
  ).user;

const client =
  new proto.UserService(
      "localhost:50051",
      grpc.credentials.createInsecure()
  );

client.GetUser(
    {
        id: "123"
    },
    (error, response) => {

        if(error)
            return console.error(error);

        console.log(response);
    }
);