const grpc=require('@grpc/grpc-js');
const protoLoader= require('@grpc/proto-loader');

const packageDefinition= protoLoader.loadSync("./proto/user.proto");

const proto= grpc.loadPackageDefinition(packageDefinition).user;

function GetUser(call, callback){
    callback(null, {
        id: call.request.id,
        name: "Vinay Jain",
        email: "test@gmail.com"
    });
}

const server= new grpc.Server();

server.addService(proto.UserService.service, {GetUser: GetUser});

server.bindAsync("0.0.0.0:50051",grpc.ServerCredentials.createInsecure(),()=>{
    console.log("Server is started");
    server.start();
});

