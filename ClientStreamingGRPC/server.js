const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const { error } = require('console');
const fs = require("fs");

const packageDefinition = protoLoader.loadSync("./proto/file.proto");
const proto = grpc.loadPackageDefinition(packageDefinition).file;

function uploadFile(
    call, callback
) {
    console.log("File is uploading...");
    const writeStream =
        fs.createWriteStream(
            "./uploads/output.bin"
        );
    call.on("data", (data) => {
        console.log("Recieved chunk of data");
        writeStream.write(data.chunk);
    });

    call.on("end", () => {
        console.log("File upload completed");
        writeStream.end();
        callback(null, { message: "File uploaded successfully" });

    });

    call.on("error", (error) => {
        console.error("Error while uploading file", error);
        writeStream.destroy();
    })
}

const server = new grpc.Server();

server.addService(
    proto.FileService.service,
    {
        uploadFile
    }
);

server.bindAsync(
    "0.0.0.0:50051",
    grpc.ServerCredentials.createInsecure(),
    ()=>{

        console.log(
            "Server Started on Port 50051"
        );

        server.start();
    }
);

